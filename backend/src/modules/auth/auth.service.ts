import { randomUUID } from "node:crypto";
import User, { type IUser } from "../../models/User.js";
import RefreshToken from "../../models/RefreshToken.js";
import { hashPassword, verifyPassword, hashRefreshToken } from "../../utils/password.js";
import { signAccessToken, parseRefreshExpiry } from "../../utils/jwt.js";
import { generateParticipantId, assignStudyGroup } from "../../utils/research.js";
import { env } from "../../config/env.js";
import type {
  StudentSignupInput,
  TeacherSignupInput,
  UpdateProfileInput,
} from "./auth.validators.js";
import { studentSignupSchema, teacherSignupSchema } from "./auth.validators.js";

import { generateUniqueTeacherJoinCode, normalizeJoinCode } from "../../utils/joinCode.js";

// ─── Helpers ─────────────────────────────────────

interface TokenPair {
  accessToken: string;
  opaqueRefreshToken: string; // raw token to set in cookie
}

async function createTokenPair(user: IUser): Promise<TokenPair> {
  const accessToken = signAccessToken(user._id, user.role, {
    participant_id: user.participantId,
    study_group: user.studyGroup,
    consent_research: user.consentResearch,
  });

  // Generate opaque refresh token
  const { randomBytes } = await import("node:crypto");
  const opaqueRefreshToken = randomBytes(48).toString("hex");

  // Hash it before storing
  const tokenHash = await hashRefreshToken(opaqueRefreshToken);

  const expiresAt = new Date(Date.now() + parseRefreshExpiry());

  await RefreshToken.create({
    userId: user._id,
    tokenHash,
    family: randomUUID(),
    expiresAt,
  });

  return { accessToken, opaqueRefreshToken };
}

// ─── Service Functions ──────────────────────────

export async function signupStudent(
  rawInput: StudentSignupInput
): Promise<{ user: Record<string, unknown>; tokens: TokenPair; warning?: string }> {
  const input = studentSignupSchema.parse(rawInput);

  // Check if email already exists
  const existing = await User.findOne({ email: input.email });
  if (existing) {
    throw new AppError(409, "Email already registered", "EMAIL_EXISTS");
  }

  const passwordHash = await hashPassword(input.password);

  // Research fields
  const participantId = input.consent_research
    ? generateParticipantId()
    : undefined;
  const studyGroup = input.consent_research
    ? assignStudyGroup()
    : undefined;

  let teacherId: typeof User.prototype._id | null = null;
  let linkedAt: Date | null = null;
  let warning: string | undefined;

  // Optional join code lookup
  if (input.join_code && input.join_code.trim()) {
    const code = normalizeJoinCode(input.join_code);
    const teacher = await User.findOne({ role: "teacher", join_code: code });
    if (teacher) {
      teacherId = teacher._id;
      linkedAt = new Date();
    } else {
      warning = "Invalid class code, account created without a linked teacher";
    }
  }

  const user = await User.create({
    name: input.name,
    email: input.email,
    passwordHash,
    role: "student",
    studentProfile: {
      grade: input.grade,
      language: input.language,
      board: input.board,
      learningGoal: input.learningGoal,
      subjects: input.subjects,
      dailyGoal: input.dailyGoal,
    },
    teacher_id: teacherId,
    linked_at: linkedAt,
    consentResearch: input.consent_research,
    participantId,
    studyGroup,
    joinedDate: new Date(),
  });

  const tokens = await createTokenPair(user);

  return {
    user: user.toFrontendJSON(),
    tokens,
    ...(warning && { warning }),
  };
}

export async function signupTeacher(
  rawInput: TeacherSignupInput
): Promise<{ user: Record<string, unknown>; tokens: TokenPair }> {
  const input = teacherSignupSchema.parse(rawInput);

  // Validate invite code
  if (input.invite_code !== env.TEACHER_INVITE_CODE) {
    throw new AppError(403, "Invalid invite code", "INVALID_INVITE");
  }

  const existing = await User.findOne({ email: input.email });
  if (existing) {
    throw new AppError(409, "Email already registered", "EMAIL_EXISTS");
  }

  const passwordHash = await hashPassword(input.password);
  const joinCode = await generateUniqueTeacherJoinCode();

  const user = await User.create({
    name: input.name,
    email: input.email,
    passwordHash,
    role: "teacher",
    teacherProfile: {
      designation: input.designation,
      institution: input.institution,
      department: input.department,
      teachingGrades: input.teachingGrades,
      subjects: input.subjects,
      teachingTools: input.teachingTools,
      language: input.language,
    },
    join_code: joinCode,
    joinedDate: new Date(),
  });

  const tokens = await createTokenPair(user);

  return {
    user: user.toFrontendJSON(),
    tokens,
  };
}

export async function login(
  email: string,
  password: string
): Promise<{ user: Record<string, unknown>; tokens: TokenPair }> {
  const user = await User.findOne({ email });
  if (!user) {
    throw new AppError(401, "Invalid email or password", "AUTH_FAILED");
  }

  const valid = await verifyPassword(user.passwordHash, password);
  if (!valid) {
    throw new AppError(401, "Invalid email or password", "AUTH_FAILED");
  }

  // Update last login
  user.lastLoginAt = new Date();
  await user.save();

  const tokens = await createTokenPair(user);

  return {
    user: user.toFrontendJSON(),
    tokens,
  };
}

export async function refreshTokens(
  rawToken: string
): Promise<{ accessToken: string; opaqueRefreshToken: string }> {
  // Find all non-revoked refresh tokens and try to match
  const allTokens = await RefreshToken.find({ revoked: false });

  let matchedToken: typeof allTokens[0] | null = null;

  for (const t of allTokens) {
    const { verify } = await import("argon2");
    const isMatch = await verify(t.tokenHash, rawToken);
    if (isMatch) {
      matchedToken = t;
      break;
    }
  }

  if (!matchedToken) {
    // Possible reuse detected — revoke entire family if we find a revoked match
    const revokedTokens = await RefreshToken.find({ revoked: true });
    for (const t of revokedTokens) {
      const { verify } = await import("argon2");
      const isMatch = await verify(t.tokenHash, rawToken);
      if (isMatch) {
        // Reuse detected! Revoke entire family
        await RefreshToken.updateMany(
          { family: t.family },
          { revoked: true }
        );
        break;
      }
    }
    throw new AppError(401, "Invalid refresh token", "REFRESH_INVALID");
  }

  if (matchedToken.expiresAt < new Date()) {
    throw new AppError(401, "Refresh token expired", "REFRESH_EXPIRED");
  }

  // Rotation: revoke the used token
  matchedToken.revoked = true;
  await matchedToken.save();

  // Find the user
  const user = await User.findById(matchedToken.userId);
  if (!user) {
    throw new AppError(401, "User not found", "USER_NOT_FOUND");
  }

  // Issue new pair in the same family
  const accessToken = signAccessToken(user._id, user.role, {
    participant_id: user.participantId,
    study_group: user.studyGroup,
    consent_research: user.consentResearch,
  });
  const { randomBytes } = await import("node:crypto");
  const opaqueRefreshToken = randomBytes(48).toString("hex");
  const tokenHash = await hashRefreshToken(opaqueRefreshToken);
  const expiresAt = new Date(Date.now() + parseRefreshExpiry());

  await RefreshToken.create({
    userId: user._id,
    tokenHash,
    family: matchedToken.family,
    expiresAt,
  });

  return { accessToken, opaqueRefreshToken };
}

export async function logout(rawToken: string): Promise<void> {
  // Find and revoke the token and its family
  const allTokens = await RefreshToken.find({ revoked: false });

  for (const t of allTokens) {
    const { verify } = await import("argon2");
    const isMatch = await verify(t.tokenHash, rawToken);
    if (isMatch) {
      // Revoke entire family
      await RefreshToken.updateMany({ family: t.family }, { revoked: true });
      return;
    }
  }
  // If token not found, silently succeed (idempotent)
}

export async function getMe(
  userId: string
): Promise<Record<string, unknown>> {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError(404, "User not found", "USER_NOT_FOUND");
  }

  const json = user.toFrontendJSON();

  if (user.role === "student") {
    if (user.teacher_id) {
      const teacher = await User.findById(user.teacher_id);
      json.linkedTeacher = teacher
        ? {
            id: teacher._id.toString(),
            name: teacher.name,
            institution: teacher.teacherProfile?.institution || "",
            designation: teacher.teacherProfile?.designation || "",
          }
        : null;
    } else {
      json.linkedTeacher = null;
    }
  }

  return json;
}

export async function updateMe(
  userId: string,
  updates: UpdateProfileInput
): Promise<Record<string, unknown>> {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError(404, "User not found", "USER_NOT_FOUND");
  }

  // Common fields
  if (updates.name !== undefined) user.name = updates.name;
  if (updates.avatar !== undefined) user.avatar = updates.avatar;

  // Student-specific
  if (user.role === "student" && user.studentProfile) {
    if (updates.grade !== undefined) user.studentProfile.grade = updates.grade;
    if (updates.language !== undefined) user.studentProfile.language = updates.language;
    if (updates.board !== undefined) user.studentProfile.board = updates.board;
    if (updates.learningGoal !== undefined) user.studentProfile.learningGoal = updates.learningGoal;
    if (updates.subjects !== undefined) user.studentProfile.subjects = updates.subjects;
    if (updates.dailyGoal !== undefined) user.studentProfile.dailyGoal = updates.dailyGoal;
  }

  // Teacher-specific
  if (user.role === "teacher" && user.teacherProfile) {
    if (updates.designation !== undefined) user.teacherProfile.designation = updates.designation;
    if (updates.institution !== undefined) user.teacherProfile.institution = updates.institution;
    if (updates.department !== undefined) user.teacherProfile.department = updates.department;
    if (updates.teachingGrades !== undefined) user.teacherProfile.teachingGrades = updates.teachingGrades;
    if (updates.subjects !== undefined) user.teacherProfile.subjects = updates.subjects;
    if (updates.teachingTools !== undefined) user.teacherProfile.teachingTools = updates.teachingTools;
    if (updates.experience !== undefined) user.teacherProfile.experience = updates.experience;
    if (updates.teacherId !== undefined) user.teacherProfile.teacherId = updates.teacherId;
  }

  user.markModified("studentProfile");
  user.markModified("teacherProfile");
  await user.save();

  return user.toFrontendJSON();
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError(404, "User not found", "USER_NOT_FOUND");
  }

  const valid = await verifyPassword(user.passwordHash, currentPassword);
  if (!valid) {
    throw new AppError(400, "Current password is incorrect", "WRONG_PASSWORD");
  }

  user.passwordHash = await hashPassword(newPassword);
  await user.save();

  // Revoke all refresh tokens (force re-login everywhere)
  await RefreshToken.updateMany({ userId: user._id }, { revoked: true });
}

// ─── AppError Class ─────────────────────────────

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

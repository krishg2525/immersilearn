import mongoose, { Schema, type Document, type Types } from "mongoose";

// ─── Interfaces ──────────────────────────────────

export interface IStudentProfile {
  grade: string;
  language: string;
  board: string;
  learningGoal: string;
  subjects: string[];
  dailyGoal: string;
}

export interface ITeacherProfile {
  designation: string;
  institution: string;
  department: string;
  teachingGrades: string[];
  subjects: string[];
  teachingTools: string[];
  language: string;
  experience: string;
  teacherId: string;
}

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: "student" | "teacher" | "admin";
  avatar: string | null;

  // Student-specific
  studentProfile?: IStudentProfile;
  teacher_id?: Types.ObjectId | null;
  linked_at?: Date | null;

  // Teacher-specific
  teacherProfile?: ITeacherProfile;
  join_code?: string;

  // Research fields (students only)
  participantId?: string;
  studyGroup?: "control" | "experimental";
  consentResearch: boolean;

  // Timestamps
  joinedDate: Date;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;

  // Methods
  toFrontendJSON(): Record<string, unknown>;
}

// ─── Schema ──────────────────────────────────────

const studentProfileSchema = new Schema<IStudentProfile>(
  {
    grade: { type: String, default: "Class 10" },
    language: { type: String, default: "English" },
    board: { type: String, default: "CBSE" },
    learningGoal: { type: String, default: "3D & Spatial Concept Mastery" },
    subjects: [{ type: String }],
    dailyGoal: { type: String, default: "30 mins/day" },
  },
  { _id: false }
);

const teacherProfileSchema = new Schema<ITeacherProfile>(
  {
    designation: { type: String, default: "" },
    institution: { type: String, default: "" },
    department: { type: String, default: "" },
    teachingGrades: [{ type: String }],
    subjects: [{ type: String }],
    teachingTools: [{ type: String }],
    language: { type: String, default: "English" },
    experience: { type: String, default: "" },
    teacherId: { type: String, default: "" },
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      required: true,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },
    avatar: { type: String, default: null },

    // Nested profiles
    studentProfile: { type: studentProfileSchema, default: undefined },
    teacherProfile: { type: teacherProfileSchema, default: undefined },

    // Direct Teacher-Student Relationship
    join_code: {
      type: String,
      trim: true,
      uppercase: true,
    },
    teacher_id: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    linked_at: {
      type: Date,
      default: null,
    },

    // Research
    participantId: { type: String, unique: true, sparse: true },
    studyGroup: { type: String, enum: ["control", "experimental"] },
    consentResearch: { type: Boolean, default: false },

    // Dates
    joinedDate: { type: Date, default: Date.now },
    lastLoginAt: { type: Date },
  },
  {
    timestamps: true,
    toJSON: {
      // Never leak passwordHash
      transform(_doc, ret: Record<string, unknown>) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// ─── Indexes ─────────────────────────────────────

userSchema.index({ role: 1 });
userSchema.index({ join_code: 1 }, { unique: true, sparse: true });
userSchema.index({ teacher_id: 1, role: 1 });
userSchema.index({ "teacherProfile.institution": 1 });

// ─── Virtuals / Methods ─────────────────────────

/**
 * Transform Mongoose doc to the exact user shape the frontend expects.
 * Called explicitly — not the default toJSON (which strips passwordHash).
 */
userSchema.methods.toFrontendJSON = function (): Record<string, unknown> {
  const u = this as IUser;

  // Common fields
  const base: Record<string, unknown> = {
    id: u._id.toString(),
    name: u.name,
    email: u.email,
    role: u.role,
    avatar: u.avatar,
    joinedDate: u.joinedDate ? u.joinedDate.toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
  };

  if (u.role === "student" && u.studentProfile) {
    return {
      ...base,
      grade: u.studentProfile.grade,
      language: u.studentProfile.language,
      board: u.studentProfile.board,
      learningGoal: u.studentProfile.learningGoal,
      subjects: u.studentProfile.subjects,
      dailyGoal: u.studentProfile.dailyGoal,
      teacher_id: u.teacher_id ? u.teacher_id.toString() : null,
      linked_at: u.linked_at ? u.linked_at.toISOString() : null,
    };
  }

  if (u.role === "teacher" && u.teacherProfile) {
    return {
      ...base,
      designation: u.teacherProfile.designation,
      institution: u.teacherProfile.institution,
      department: u.teacherProfile.department,
      teachingGrades: u.teacherProfile.teachingGrades,
      subjects: u.teacherProfile.subjects,
      language: u.teacherProfile.language,
      experience: u.teacherProfile.experience,
      teacherId: u.teacherProfile.teacherId,
      join_code: u.join_code || null,
    };
  }

  return base;
};

// ─── Model ───────────────────────────────────────

const User = mongoose.model<IUser>("User", userSchema);
export { User };
export default User;

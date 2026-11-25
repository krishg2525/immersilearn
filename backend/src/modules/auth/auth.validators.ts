import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email().max(254).transform((v) => v.toLowerCase().trim()),
  password: z.string().min(1, "Password is required"),
});

export const studentSignupSchema = z.object({
  name: z.string().min(1).max(100).trim(),
  email: z.string().email().max(254).transform((v) => v.toLowerCase().trim()),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  grade: z.string().optional().default("Class 10"),
  language: z.enum(["English", "Hindi", "Hinglish"]).optional().default("English"),
  board: z.string().optional().default("CBSE"),
  learningGoal: z.string().optional().default("3D & Spatial Concept Mastery"),
  subjects: z.array(z.string()).optional().default([]),
  dailyGoal: z
    .enum(["15 mins/day", "30 mins/day", "45 mins/day", "60 mins/day"])
    .optional()
    .default("30 mins/day"),
  consent_research: z.boolean().optional().default(false),
  join_code: z.string().trim().toUpperCase().optional(),
});

export const teacherSignupSchema = z.object({
  name: z.string().min(1).max(100).trim(),
  email: z.string().email().max(254).transform((v) => v.toLowerCase().trim()),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  institution: z.string().min(1).max(200).trim(),
  designation: z.string().optional().default(""),
  department: z.string().optional().default(""),
  teachingGrades: z.array(z.string()).optional().default([]),
  subjects: z.array(z.string()).optional().default([]),
  teachingTools: z.array(z.string()).optional().default([]),
  language: z.string().optional().default("English"),
  invite_code: z.string().min(1, "Invite code is required"),
});

export const updateProfileSchema = z
  .object({
    name: z.string().min(1).max(100).trim().optional(),
    avatar: z.string().nullable().optional(),

    // Student fields
    grade: z.string().optional(),
    language: z.string().optional(),
    board: z.string().optional(),
    learningGoal: z.string().optional(),
    subjects: z.array(z.string()).optional(),
    dailyGoal: z.string().optional(),

    // Teacher fields
    designation: z.string().optional(),
    institution: z.string().optional(),
    department: z.string().optional(),
    teachingGrades: z.array(z.string()).optional(),
    teachingTools: z.array(z.string()).optional(),
    experience: z.string().optional(),
    teacherId: z.string().optional(),
  })
  .strict();

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type StudentSignupInput = z.input<typeof studentSignupSchema>;
export type TeacherSignupInput = z.input<typeof teacherSignupSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

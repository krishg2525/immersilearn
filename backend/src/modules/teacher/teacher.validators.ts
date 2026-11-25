import { z } from "zod";

export const assignmentQuestionSchema = z.object({
  id: z.string().optional(),
  question: z.string().min(1, "Question cannot be empty"),
  options: z.array(z.string().min(1)).min(2, "At least 2 options required"),
  correctAnswer: z.number().int().min(0),
  explanation: z.string().optional().default(""),
});

export const createAssignmentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  subject: z.string().optional(),
  modelId: z.string().optional(),
  modelName: z.string().optional(),
  lessonId: z.string().optional(),
  instructions: z.string().optional(),
  dueDate: z.string().or(z.date()),
  status: z.enum(["active", "completed", "draft"]).default("active"),
  customQuestions: z.array(assignmentQuestionSchema).optional().default([]),
});

export const updateAssignmentSchema = createAssignmentSchema.partial();

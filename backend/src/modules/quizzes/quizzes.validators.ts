import { z } from "zod";

export const quizQuestionSchema = z.object({
  id: z.string().optional(),
  question: z.string().min(1, "Question cannot be empty").trim(),
  options: z.array(z.string().min(1, "Option text cannot be empty")).min(2, "At least 2 options required"),
  correctAnswer: z.number().int().min(0, "Correct answer index must be at least 0"),
  explanation: z.string().optional().default(""),
  spatialHotspotId: z.string().optional(),
}).refine((data) => data.correctAnswer < data.options.length, {
  message: "correctAnswer index out of options bounds",
  path: ["correctAnswer"],
});

export const createQuizSchema = z.object({
  title: z.string().min(1, "Title is required").trim(),
  description: z.string().optional().default(""),
  subject: z.string().optional().default("Science"),
  courseId: z.string().optional(),
  modelId: z.string().optional(),
  modelName: z.string().optional(),
  passingScore: z.number().min(0).max(100).default(60),
  timeLimitMinutes: z.number().min(1).max(180).default(15),
  isPublished: z.boolean().optional().default(true),
  questions: z.array(quizQuestionSchema).min(1, "At least 1 question is required"),
});

export const updateQuizSchema = createQuizSchema.partial();

export const submitQuizSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.union([z.string(), z.number()]),
      selectedOption: z.number().int().min(0),
    })
  ),
  durationSeconds: z.number().int().min(0).default(0),
});

export type CreateQuizInput = z.infer<typeof createQuizSchema>;
export type UpdateQuizInput = z.infer<typeof updateQuizSchema>;
export type SubmitQuizInput = z.infer<typeof submitQuizSchema>;


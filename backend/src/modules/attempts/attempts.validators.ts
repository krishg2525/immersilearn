import { z } from "zod";

export const createAttemptSchema = z.object({
  kind: z.enum(["quiz", "pretest", "posttest"]).default("quiz"),
  quizId: z.string().min(1, "quizId is required"),
  lessonId: z.string().optional(),
  answers: z
    .array(
      z.object({
        questionId: z.union([z.string(), z.number()]),
        selectedOption: z.number(),
        isCorrect: z.boolean().optional(),
      })
    )
    .default([]),
  score: z.number().min(0).default(0),
  total: z.number().positive().default(5),
  percentage: z.number().min(0).max(100).optional(),
  durationSeconds: z.number().nonnegative().default(0),
});

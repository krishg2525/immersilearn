import { z } from "zod";

export const enrollSchema = z.object({
  courseId: z.string().min(1, "courseId is required"),
});

export const updateLessonProgressSchema = z.object({
  courseId: z.string().optional(),
  status: z.enum(["completed", "in-progress", "not-started"]).optional(),
  timeSpentSeconds: z.number().nonnegative().optional(),
  modesUsed: z.array(z.string()).optional(),
  score: z.number().min(0).max(100).optional(),
});

export const updateCurrentLessonSchema = z.object({
  courseId: z.string().min(1),
  lessonId: z.string().min(1),
});

export const addLearningTimeSchema = z.object({
  minutes: z.number().positive(),
});

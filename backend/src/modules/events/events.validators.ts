import { z } from "zod";

export const eventItemSchema = z.object({
  sessionId: z.string().optional(),
  type: z.string().min(1),
  lessonId: z.string().optional(),
  courseId: z.string().optional(),
  payload: z.record(z.any()).optional(),
  ts: z.union([z.string(), z.number(), z.date()]).optional(),
});

export const batchEventsSchema = z.object({
  events: z.array(eventItemSchema).min(1).max(100),
});

import { z } from "zod";

export const upsertNoteSchema = z.object({
  courseId: z.string().optional(),
  text: z.string().default(""),
  bookmarked: z.boolean().optional(),
});

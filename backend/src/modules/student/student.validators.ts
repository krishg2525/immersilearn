import { z } from "zod";

export const linkTeacherSchema = z.object({
  join_code: z
    .string()
    .min(1, "Class join code is required")
    .transform((v) => v.trim().toUpperCase()),
});

export type LinkTeacherInput = z.infer<typeof linkTeacherSchema>;

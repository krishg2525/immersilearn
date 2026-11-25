import { randomBytes } from "node:crypto";
import { env } from "../config/env.js";

/**
 * Generate a participant ID like "P-A3X9K2".
 * 6 alphanumeric characters (uppercase + digits).
 */
export function generateParticipantId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const bytes = randomBytes(6);
  let id = env.PARTICIPANT_PREFIX;

  for (let i = 0; i < 6; i++) {
    id += chars[bytes[i]! % chars.length];
  }

  return id;
}

/**
 * Assign a study group using simple random assignment (50/50).
 */
export function assignStudyGroup(): "control" | "experimental" {
  return randomBytes(1)[0]! % 2 === 0 ? "control" : "experimental";
}

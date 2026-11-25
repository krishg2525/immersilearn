import crypto from "node:crypto";
import User from "../models/User.js";

// Exclude ambiguous characters: 0, O, 1, I, L
export const JOIN_CODE_CHARSET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const JOIN_CODE_LENGTH = 6;

/**
 * Generate a random 6-character uppercase alphanumeric code using unambiguous characters.
 */
export function generateRawJoinCode(): string {
  let result = "";
  const charsetLength = JOIN_CODE_CHARSET.length;
  for (let i = 0; i < JOIN_CODE_LENGTH; i++) {
    const randomIndex = crypto.randomInt(0, charsetLength);
    result += JOIN_CODE_CHARSET[randomIndex];
  }
  return result;
}

/**
 * Generates a unique join code for a teacher, retrying on collision.
 */
export async function generateUniqueTeacherJoinCode(maxRetries = 10): Promise<string> {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const code = generateRawJoinCode();
    const existing = await User.findOne({ role: "teacher", join_code: code });
    if (!existing) {
      return code;
    }
  }
  throw new Error("Failed to generate unique teacher join code after multiple attempts");
}

/**
 * Clean & normalize client-provided join codes.
 */
export function normalizeJoinCode(code: string): string {
  return code.trim().toUpperCase();
}

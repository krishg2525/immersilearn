import jwt from "jsonwebtoken";
import { randomBytes } from "node:crypto";
import { env } from "../config/env.js";
import type { Types } from "mongoose";

export interface AccessTokenPayload {
  id: string; // userId
  sub: string; // userId
  role: "student" | "teacher" | "admin";
  participant_id?: string;
  study_group?: "control" | "experimental";
  consent_research?: boolean;
}

/**
 * Sign a short-lived access token (default 15m).
 */
export function signAccessToken(
  userId: Types.ObjectId | string,
  role: "student" | "teacher" | "admin",
  extra?: {
    participant_id?: string;
    study_group?: "control" | "experimental";
    consent_research?: boolean;
  }
): string {
  const payload: AccessTokenPayload = {
    id: userId.toString(),
    sub: userId.toString(),
    role,
    participant_id: extra?.participant_id,
    study_group: extra?.study_group,
    consent_research: extra?.consent_research,
  };

  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as string & jwt.SignOptions["expiresIn"],
  });
}

/**
 * Verify and decode an access token.
 * Throws on invalid/expired token.
 */
export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
}

/**
 * Generate a cryptographically random opaque refresh token (hex string).
 */
export function generateOpaqueToken(): string {
  return randomBytes(48).toString("hex");
}

/**
 * Parse JWT_REFRESH_EXPIRES_IN (e.g. "7d") into milliseconds.
 */
export function parseRefreshExpiry(): number {
  const raw = env.JWT_REFRESH_EXPIRES_IN;
  const match = raw.match(/^(\d+)(s|m|h|d)$/);
  if (!match) return 7 * 24 * 60 * 60 * 1000; // 7 days default

  const value = parseInt(match[1]!, 10);
  const unit = match[2]!;

  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return value * (multipliers[unit] ?? 86400000);
}

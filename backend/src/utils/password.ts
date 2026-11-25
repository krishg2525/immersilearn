import * as argon2 from "argon2";

/**
 * Hash a password with argon2id (recommended for password storage).
 */
export async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456, // ~19 MB
    timeCost: 2,
    parallelism: 1,
  });
}

/**
 * Verify a password against an argon2 hash.
 */
export async function verifyPassword(
  hash: string,
  password: string
): Promise<boolean> {
  return argon2.verify(hash, password);
}

/**
 * Hash a refresh token with argon2 (lower cost — we verify on every refresh).
 */
export async function hashRefreshToken(token: string): Promise<string> {
  return argon2.hash(token, {
    type: argon2.argon2id,
    memoryCost: 4096, // 4 MB — faster for token verification
    timeCost: 2,
    parallelism: 1,
  });
}

/**
 * Verify a refresh token against its stored hash.
 */
export async function verifyRefreshToken(
  hash: string,
  token: string
): Promise<boolean> {
  return argon2.verify(hash, token);
}

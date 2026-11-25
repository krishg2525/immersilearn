import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken, type AccessTokenPayload } from "../utils/jwt.js";

/**
 * Extend Express Request to include `user` after auth.
 */
declare global {
  namespace Express {
    interface Request {
      user?: AccessTokenPayload;
    }
  }
}

/**
 * Require a valid Bearer access token.
 * Attaches decoded payload to `req.user`.
 */
export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ detail: "Access token required", code: "NO_TOKEN" });
    return;
  }

  const token = header.slice(7);

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch {
    res
      .status(401)
      .json({ detail: "Invalid or expired access token", code: "TOKEN_INVALID" });
  }
}

/**
 * Require specific role(s). Must be called AFTER requireAuth.
 */
export function requireRole(...roles: Array<"student" | "teacher" | "admin">) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ detail: "Not authenticated", code: "NO_TOKEN" });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ detail: "Forbidden", code: "ROLE_MISMATCH" });
      return;
    }

    next();
  };
}

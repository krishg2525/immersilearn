import { Router, type Request, type Response } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { env } from "../../config/env.js";
import {
  loginSchema,
  studentSignupSchema,
  teacherSignupSchema,
  updateProfileSchema,
  changePasswordSchema,
} from "./auth.validators.js";
import {
  login,
  signupStudent,
  signupTeacher,
  refreshTokens,
  logout,
  getMe,
  updateMe,
  changePassword,
  AppError,
} from "./auth.service.js";

const router = Router();

// ─── Cookie helpers ──────────────────────────────

function setRefreshCookie(res: Response, token: string): void {
  const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  res.cookie(env.COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SECURE ? "none" : "lax",
    domain: env.COOKIE_DOMAIN || undefined,
    path: "/",
    maxAge,
  });
}

function clearRefreshCookie(res: Response): void {
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SECURE ? "none" : "lax",
    domain: env.COOKIE_DOMAIN || undefined,
    path: "/",
  });
}

// ─── Error handler helper ───────────────────────

function handleError(res: Response, err: unknown): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ detail: err.message, code: err.code });
    return;
  }
  console.error("Unhandled error:", err);
  res.status(500).json({ detail: "Internal server error", code: "INTERNAL" });
}

// ─── POST /auth/signup/student ──────────────────

router.post("/signup/student", async (req: Request, res: Response) => {
  try {
    const data = studentSignupSchema.parse(req.body);
    const { user, tokens, warning } = await signupStudent(data);
    setRefreshCookie(res, tokens.opaqueRefreshToken);
    res.status(201).json({
      data: { user, accessToken: tokens.accessToken },
      ...(warning ? { warning } : {}),
    });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    handleError(res, err);
  }
});

// ─── POST /auth/signup/teacher ──────────────────

router.post("/signup/teacher", async (req: Request, res: Response) => {
  try {
    const data = teacherSignupSchema.parse(req.body);
    const { user, tokens } = await signupTeacher(data);
    setRefreshCookie(res, tokens.opaqueRefreshToken);
    res.status(201).json({ data: { user, accessToken: tokens.accessToken } });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    handleError(res, err);
  }
});

// ─── POST /auth/login ───────────────────────────

router.post("/login", async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const { user, tokens } = await login(data.email, data.password);
    setRefreshCookie(res, tokens.opaqueRefreshToken);
    res.json({ data: { user, accessToken: tokens.accessToken } });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    handleError(res, err);
  }
});

// ─── POST /auth/refresh ─────────────────────────

router.post("/refresh", async (req: Request, res: Response) => {
  try {
    const rawToken = req.cookies?.[env.COOKIE_NAME];
    if (!rawToken) {
      res.status(401).json({ detail: "No refresh token", code: "NO_REFRESH" });
      return;
    }

    const { accessToken, opaqueRefreshToken } = await refreshTokens(rawToken);
    setRefreshCookie(res, opaqueRefreshToken);
    res.json({ data: { accessToken } });
  } catch (err) {
    clearRefreshCookie(res);
    handleError(res, err);
  }
});

// ─── POST /auth/logout ──────────────────────────

router.post("/logout", async (req: Request, res: Response) => {
  try {
    const rawToken = req.cookies?.[env.COOKIE_NAME];
    if (rawToken) {
      await logout(rawToken);
    }
    clearRefreshCookie(res);
    res.status(204).end();
  } catch {
    clearRefreshCookie(res);
    res.status(204).end();
  }
});

// ─── GET /auth/me ───────────────────────────────

router.get("/me", requireAuth, async (req: Request, res: Response) => {
  try {
    const user = await getMe(req.user!.sub);
    res.json({ data: { user } });
  } catch (err) {
    handleError(res, err);
  }
});

// ─── PATCH /auth/me ─────────────────────────────

router.patch("/me", requireAuth, async (req: Request, res: Response) => {
  try {
    const updates = updateProfileSchema.parse(req.body);
    const user = await updateMe(req.user!.sub, updates);
    res.json({ data: { user } });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    handleError(res, err);
  }
});

// ─── POST /auth/change-password ─────────────────

router.post(
  "/change-password",
  requireAuth,
  async (req: Request, res: Response) => {
    try {
      const data = changePasswordSchema.parse(req.body);
      await changePassword(req.user!.sub, data.currentPassword, data.newPassword);
      clearRefreshCookie(res);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.name === "ZodError") {
        res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
        return;
      }
      handleError(res, err);
    }
  }
);

// ─── POST /auth/forgot-password (stub) ──────────

router.post("/forgot-password", (_req: Request, res: Response) => {
  res.status(501).json({ detail: "Not implemented", code: "NOT_IMPLEMENTED" });
});

// ─── POST /auth/reset-password (stub) ───────────

router.post("/reset-password", (_req: Request, res: Response) => {
  res.status(501).json({ detail: "Not implemented", code: "NOT_IMPLEMENTED" });
});

export default router;

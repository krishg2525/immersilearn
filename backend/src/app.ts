import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import authRoutes from "./modules/auth/auth.routes.js";
import progressRoutes from "./modules/progress/progress.routes.js";
import attemptsRoutes from "./modules/attempts/attempts.routes.js";
import notesRoutes from "./modules/notes/notes.routes.js";
import eventsRoutes from "./modules/events/events.routes.js";
import teacherRoutes from "./modules/teacher/teacher.routes.js";
import studentRoutes from "./modules/student/student.routes.js";
import assessmentsRoutes from "./modules/assessments/assessments.routes.js";
import quizzesRoutes from "./modules/quizzes/quizzes.routes.js";
import surveysRoutes from "./modules/surveys/surveys.routes.js";
import researchRoutes from "./modules/research/research.routes.js";
import { ZodError } from "zod";
import { AppError } from "./modules/auth/auth.service.js";
import adminRoutes from "./modules/admin/admin.routes.js";
import { createRateLimiter } from "./middleware/rateLimiter.js";

const app = express();

// Trust reverse proxy (Render, Railway, Nginx) for accurate client IPs and secure cookies
app.set("trust proxy", 1);

// Disable x-powered-by to prevent Express fingerprinting
app.disable("x-powered-by");

// ─── Production Security Headers ────────────────
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-XSS-Protection", "0");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  if (env.NODE_ENV === "production" || env.COOKIE_SECURE) {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  next();
});

// ─── Global Middleware ──────────────────────────

const allowedOrigins = env.CORS_ORIGIN.split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const isOriginAllowed = (origin?: string): boolean => {
  // Allow requests with no origin (like mobile apps, curl, server-to-server)
  if (!origin) return true;
  if (allowedOrigins.includes(origin) || allowedOrigins.includes("*")) return true;
  // Automatically allow any localhost or 127.0.0.1 port in development / non-production mode
  if (env.NODE_ENV !== "production") {
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return true;
    }
  }
  return false;
};

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (isOriginAllowed(origin)) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  credentials: true, // allow cookies
  methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Auth rate limiter (100 attempts per 15m)
const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 100,
  message: "Too many authentication requests. Please try again after 15 minutes.",
});

// ─── Health Check ───────────────────────────────

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ─── API Routes ─────────────────────────────────

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/attempts", attemptsRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/quizzes", quizzesRoutes);
app.use("/api/assessments", assessmentsRoutes);
app.use("/api/surveys", surveysRoutes);
app.use("/api/research", researchRoutes);
app.use("/api/admin", adminRoutes);

// ─── 404 Catch-all ──────────────────────────────

app.use((_req, res) => {
  res.status(404).json({ detail: "Not found", code: "NOT_FOUND" });
});

// ─── Global Error Handler ───────────────────────

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ): void => {
    if (err instanceof ZodError) {
      res.status(400).json({
        detail: "Validation failed",
        code: "VALIDATION_ERROR",
        errors: err.flatten().fieldErrors,
      });
      return;
    }
    if (err instanceof AppError) {
      res.status(err.statusCode).json({
        detail: err.message,
        code: err.code,
      });
      return;
    }
    console.error("Unhandled error:", err);
    res.status(500).json({ detail: "Internal server error", code: "INTERNAL" });
  }
);

export default app;

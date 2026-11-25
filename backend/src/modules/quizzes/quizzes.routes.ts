import { Router, Request, Response, NextFunction } from "express";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import {
  createQuizSchema,
  updateQuizSchema,
  submitQuizSchema,
} from "./quizzes.validators.js";
import * as quizzesService from "./quizzes.service.js";

const router = Router();
router.use(requireAuth);

// ─── Teacher Quiz Management Routes ───────────────────────────

// POST /api/quizzes (Teacher only: Create new quiz)
router.post("/", requireRole("teacher"), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = createQuizSchema.parse(req.body);
    const quiz = await quizzesService.createTeacherQuiz(req.user!.id, data);
    res.status(201).json({ quiz });
  } catch (err) {
    next(err);
  }
});

// GET /api/quizzes/teacher/my (Teacher only: Get my authored quizzes)
router.get("/teacher/my", requireRole("teacher"), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const quizzes = await quizzesService.getTeacherQuizzes(req.user!.id);
    res.json({ quizzes });
  } catch (err) {
    next(err);
  }
});

// PUT /api/quizzes/:id (Teacher only: Update authored quiz)
router.put("/:id", requireRole("teacher"), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = updateQuizSchema.parse(req.body);
    const quiz = await quizzesService.updateTeacherQuiz(req.user!.id, req.params.id as string, data);
    res.json({ quiz });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/quizzes/:id (Teacher only: Delete authored quiz)
router.delete("/:id", requireRole("teacher"), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await quizzesService.deleteTeacherQuiz(req.user!.id, req.params.id as string);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// ─── General / Student Accessible Routes ─────────────────────

// GET /api/quizzes/:id (Fetch quiz by ID — sanitized for students)
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const isTeacher = req.user?.role === "teacher";
    const result = await quizzesService.getQuizById(req.params.id as string, req.user?.id, isTeacher);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// POST /api/quizzes/:id/submit (Submit quiz answers for server-side grading)
router.post("/:id/submit", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = submitQuizSchema.parse(req.body);
    const result = await quizzesService.gradeTeacherQuizAttempt(req.user!.id, req.params.id as string, data);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;


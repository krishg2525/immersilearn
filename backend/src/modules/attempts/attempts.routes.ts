import { Router, Request, Response, NextFunction } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { createAttemptSchema } from "./attempts.validators.js";
import * as attemptsService from "./attempts.service.js";

const router = Router();

router.use(requireAuth);

// POST /api/attempts
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = createAttemptSchema.parse(req.body);
    const attempt = await attemptsService.recordAttempt(req.user!.id, data);
    res.status(201).json({ attempt });
  } catch (err) {
    next(err);
  }
});

// GET /api/attempts
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { quizId, lessonId, kind } = req.query;
    const attempts = await attemptsService.getAttempts(req.user!.id, {
      quizId: quizId as string,
      lessonId: lessonId as string,
      kind: kind as string,
    });
    res.json({ attempts });
  } catch (err) {
    next(err);
  }
});

export default router;

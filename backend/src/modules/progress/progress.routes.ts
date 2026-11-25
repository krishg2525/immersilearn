import { Router, Request, Response, NextFunction } from "express";
import { requireAuth } from "../../middleware/auth.js";
import {
  enrollSchema,
  updateLessonProgressSchema,
  updateCurrentLessonSchema,
  addLearningTimeSchema,
} from "./progress.validators.js";
import * as progressService from "./progress.service.js";

const router = Router();

// All progress routes require authentication
router.use(requireAuth);

// GET /api/progress
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const progress = await progressService.getProgress(req.user!.id);
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

// GET /api/progress/summary
router.get("/summary", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const summary = await progressService.getProgressSummary(req.user!.id);
    res.json({ summary });
  } catch (err) {
    next(err);
  }
});

// POST /api/progress/enroll
router.post("/enroll", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = enrollSchema.parse(req.body);
    const progress = await progressService.enrollCourse(req.user!.id, data.courseId);
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

// PUT /api/progress/lessons/:lessonId
router.put("/lessons/:lessonId", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = updateLessonProgressSchema.parse(req.body);
    const progress = await progressService.updateLessonProgress(
      req.user!.id,
      req.params.lessonId as string,
      data
    );
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

// POST /api/progress/current
router.post("/current", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = updateCurrentLessonSchema.parse(req.body);
    const progress = await progressService.setCurrentLesson(
      req.user!.id,
      data.courseId,
      data.lessonId
    );
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

// POST /api/progress/time
router.post("/time", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = addLearningTimeSchema.parse(req.body);
    const progress = await progressService.addLearningTime(req.user!.id, data.minutes);
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

// POST /api/progress/complete-course
router.post("/complete-course", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = enrollSchema.parse(req.body);
    const progress = await progressService.completeCourse(req.user!.id, data.courseId);
    res.json({ progress });
  } catch (err) {
    next(err);
  }
});

export default router;

import { Router, type Request, type Response, type NextFunction } from "express";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import { linkTeacherSchema } from "./student.validators.js";
import * as studentService from "./student.service.js";
import { AppError } from "../auth/auth.service.js";

const router = Router();

// All student routes require student role
router.use(requireAuth, requireRole("student"));

// POST /api/student/link-teacher
router.post("/link-teacher", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = req.user!.id;
    const data = linkTeacherSchema.parse(req.body);
    const result = await studentService.linkTeacherByCode(studentId, data.join_code);
    res.json(result);
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    if (err instanceof AppError) {
      res.status(err.statusCode).json({ detail: err.message, code: err.code });
      return;
    }
    next(err);
  }
});

// POST /api/student/unlink-teacher
router.post("/unlink-teacher", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = req.user!.id;
    const result = await studentService.unlinkTeacher(studentId);
    res.json(result);
  } catch (err) {
    if (err instanceof AppError) {
      res.status(err.statusCode).json({ detail: err.message, code: err.code });
      return;
    }
    next(err);
  }
});

export default router;

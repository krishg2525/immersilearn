import { Router, type Request, type Response, type NextFunction } from "express";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import {
  createAssignmentSchema,
  updateAssignmentSchema,
} from "./teacher.validators.js";
import * as teacherService from "./teacher.service.js";
import { AppError } from "../auth/auth.service.js";

const router = Router();

// All teacher routes require teacher role
router.use(requireAuth, requireRole("teacher"));

// ─── Join Code Endpoints ─────────────────────────

// GET /api/teacher/me/join-code
router.get("/me/join-code", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const joinCode = await teacherService.getTeacherJoinCode(teacherId);
    res.json({ join_code: joinCode });
  } catch (err) {
    next(err);
  }
});

// POST /api/teacher/me/join-code/regenerate
router.post("/me/join-code/regenerate", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const newJoinCode = await teacherService.regenerateTeacherJoinCode(teacherId);
    res.json({ join_code: newJoinCode });
  } catch (err) {
    next(err);
  }
});

// ─── Students Roster & Management ───────────────

// GET /api/teacher/students (Flat roster for this teacher's linked students only)
router.get("/students", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const students = await teacherService.getStudentsRoster(teacherId);
    res.json({ students });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/teacher/students/:studentId (Unlink student from this teacher)
router.delete("/students/:studentId", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const studentId = req.params.studentId as string;
    await teacherService.unlinkStudentByTeacher(teacherId, studentId);
    res.status(204).send();
  } catch (err) {
    if (err instanceof AppError) {
      res.status(err.statusCode).json({ detail: err.message, code: err.code });
      return;
    }
    next(err);
  }
});

// ─── Analytics ───────────────────────────────────

// GET /api/teacher/analytics
router.get("/analytics", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const analytics = await teacherService.getTeacherAnalytics(teacherId);
    res.json(analytics);
  } catch (err) {
    next(err);
  }
});

// ─── Assignments ─────────────────────────────────

// GET /api/teacher/assignments
router.get("/assignments", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const assignments = await teacherService.getAssignments(teacherId);
    res.json({ assignments });
  } catch (err) {
    next(err);
  }
});

// POST /api/teacher/assignments
router.post("/assignments", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const data = createAssignmentSchema.parse(req.body);
    const assignment = await teacherService.createAssignment(teacherId, data);
    res.status(201).json({ assignment });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    next(err);
  }
});

// PUT /api/teacher/assignments/:id
router.put("/assignments/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const assignmentId = req.params.id as string;
    const data = updateAssignmentSchema.parse(req.body);
    const assignment = await teacherService.updateAssignment(teacherId, assignmentId, data);
    res.json({ assignment });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      res.status(400).json({ detail: "Validation error", code: "VALIDATION", errors: err });
      return;
    }
    next(err);
  }
});

// DELETE /api/teacher/assignments/:id
router.delete("/assignments/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const assignmentId = req.params.id as string;
    await teacherService.deleteAssignment(teacherId, assignmentId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// ─── CSV Export ──────────────────────────────────

// GET /api/teacher/export/students.csv
router.get("/export/students.csv", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teacherId = req.user!.id;
    const csv = await teacherService.exportStudentsCSV(teacherId);
    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="students_roster.csv"'
    );
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

export default router;

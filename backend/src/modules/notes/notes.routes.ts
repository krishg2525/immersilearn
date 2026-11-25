import { Router, Request, Response, NextFunction } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { upsertNoteSchema } from "./notes.validators.js";
import * as notesService from "./notes.service.js";

const router = Router();

router.use(requireAuth);

// GET /api/notes
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookmarkedOnly = req.query.bookmarked === "true";
    const notes = await notesService.listNotes(req.user!.id, bookmarkedOnly);
    res.json({ notes });
  } catch (err) {
    next(err);
  }
});

// GET /api/notes/:lessonId
router.get("/:lessonId", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await notesService.getNote(
      req.user!.id,
      req.params.lessonId as string
    );
    res.json({ note });
  } catch (err) {
    next(err);
  }
});

// PUT /api/notes/:lessonId
router.put("/:lessonId", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = upsertNoteSchema.parse(req.body);
    const note = await notesService.upsertNote(
      req.user!.id,
      req.params.lessonId as string,
      data
    );
    res.json({ note });
  } catch (err) {
    next(err);
  }
});

export default router;

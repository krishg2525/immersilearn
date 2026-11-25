import { Router, Request, Response, NextFunction } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { batchEventsSchema } from "./events.validators.js";
import * as eventsService from "./events.service.js";

const router = Router();

router.use(requireAuth);

// POST /api/events/batch
router.post("/batch", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = batchEventsSchema.parse(req.body);
    const result = await eventsService.recordBatch(
      req.user!.id,
      req.user!,
      data.events
    );
    res.status(202).json(result);
  } catch (err) {
    next(err);
  }
});

export default router;

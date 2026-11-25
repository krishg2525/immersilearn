import { Router, Request, Response } from "express";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();
router.use(requireAuth);

// GET /api/research/my-group
router.get("/my-group", (req: Request, res: Response) => {
  res.json({
    participantId: req.user!.participant_id,
    studyGroup: req.user!.study_group,
    consentResearch: req.user!.consent_research,
  });
});

export default router;

import { Router, Request, Response, NextFunction } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { Survey } from "../../models/Survey.js";
import { z } from "zod";

const router = Router();
router.use(requireAuth);

const susSurveySchema = z.object({
  lessonId: z.string().optional(),
  answers: z
    .array(z.number().min(1).max(5))
    .length(10, "SUS requires exactly 10 responses (1-5 Likert scale)"),
  comments: z.string().optional(),
});

function calculateSUSScore(answers: number[]): number {
  let scoreSum = 0;
  for (let i = 0; i < 10; i++) {
    const val = answers[i];
    if (i % 2 === 0) {
      // Odd questions (1, 3, 5, 7, 9)
      scoreSum += val - 1;
    } else {
      // Even questions (2, 4, 6, 8, 10)
      scoreSum += 5 - val;
    }
  }
  return scoreSum * 2.5;
}

// POST /api/surveys/sus
router.post("/sus", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = susSurveySchema.parse(req.body);
    const susScore = calculateSUSScore(data.answers);

    const survey = await Survey.create({
      userId: req.user!.id,
      participantId: req.user!.participant_id,
      studyGroup: req.user!.study_group || "none",
      type: "sus",
      lessonId: data.lessonId,
      answers: data.answers,
      calculatedScore: susScore,
      comments: data.comments,
    });

    res.status(201).json({
      id: survey._id,
      susScore,
      interpretation:
        susScore >= 80.3
          ? "Excellent"
          : susScore >= 68
          ? "Good (Above Average)"
          : "Needs Improvement",
    });
  } catch (err) {
    next(err);
  }
});

export default router;

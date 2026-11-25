import { Router, Request, Response, NextFunction } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { ASSESSMENTS } from "../../data/assessments.js";
import { Attempt } from "../../models/Attempt.js";
import { z } from "zod";

const router = Router();
router.use(requireAuth);

const submitAssessmentSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.number(),
      selectedOption: z.number(),
    })
  ),
  durationSeconds: z.number().default(0),
});

// GET /api/assessments/:id -> get questions without answer keys
router.get("/:id", (req: Request, res: Response) => {
  const assessment = ASSESSMENTS[req.params.id as string];
  if (!assessment) {
    res.status(404).json({ detail: "Assessment not found", code: "NOT_FOUND" });
    return;
  }

  // Strip correctAnswer from questions
  const sanitizedQuestions = assessment.questions.map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options,
    topic: q.topic,
  }));

  res.json({
    assessment: {
      id: assessment.id,
      title: assessment.title,
      description: assessment.description,
      timeLimitMinutes: assessment.timeLimitMinutes,
      questions: sanitizedQuestions,
    },
  });
});

// POST /api/assessments/:id/submit -> server-side grading
router.post("/:id/submit", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const assessment = ASSESSMENTS[req.params.id as string];
    if (!assessment) {
      res.status(404).json({ detail: "Assessment not found", code: "NOT_FOUND" });
      return;
    }

    const { answers, durationSeconds } = submitAssessmentSchema.parse(req.body);

    const questionMap = new Map(assessment.questions.map((q) => [q.id, q]));
    let score = 0;
    const gradedAnswers = answers.map((ans) => {
      const q = questionMap.get(ans.questionId);
      const isCorrect = q ? q.correctAnswer === ans.selectedOption : false;
      if (isCorrect) score += 1;
      return {
        questionId: ans.questionId,
        selectedOption: ans.selectedOption,
        isCorrect,
      };
    });

    const total = assessment.questions.length;
    const percentage = Math.round((score / total) * 100);

    const kind = req.params.id.includes("pre-test") ? "pretest" : "posttest";

    const attempt = await Attempt.create({
      userId: req.user!.id,
      kind,
      quizId: req.params.id,
      answers: gradedAnswers,
      score,
      total,
      percentage,
      durationSeconds,
    });

    res.json({
      attemptId: attempt._id,
      score,
      total,
      percentage,
    });
  } catch (err) {
    next(err);
  }
});

export default router;

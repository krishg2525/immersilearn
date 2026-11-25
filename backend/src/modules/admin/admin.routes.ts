import { Router, Request, Response, NextFunction } from "express";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import { User } from "../../models/User.js";
import { Attempt } from "../../models/Attempt.js";
import { Progress } from "../../models/Progress.js";
import { Survey } from "../../models/Survey.js";
import { AnalyticsEvent } from "../../models/AnalyticsEvent.js";

const router = Router();
router.use(requireAuth, requireRole("admin"));

// GET /api/admin/research/export.csv
router.get("/research/export.csv", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const consentedStudents = await User.find({
      role: "student",
      consentResearch: true,
    });

    const headers = [
      "Participant ID",
      "Study Group",
      "Grade",
      "Pre-Test Score (%)",
      "Post-Test Score (%)",
      "Normalized Gain (%)",
      "Avg Quiz Score (%)",
      "Total Learning Time (min)",
      "Completed Lessons",
      "SUS Score",
      "Total Interaction Events",
      "3D Model Rotate Events",
      "AR Launch Events",
    ];

    const rows: string[][] = [];

    for (const student of consentedStudents) {
      const studentId = student._id;

      // Pretest & Posttest attempts
      const preTest = await Attempt.findOne({
        userId: studentId,
        kind: "pretest",
      }).sort({ createdAt: -1 });

      const postTest = await Attempt.findOne({
        userId: studentId,
        kind: "posttest",
      }).sort({ createdAt: -1 });

      const preScore = preTest?.percentage ?? null;
      const postScore = postTest?.percentage ?? null;

      let normalizedGain: number | string = "N/A";
      if (preScore !== null && postScore !== null && preScore < 100) {
        normalizedGain = Math.round(
          ((postScore - preScore) / (100 - preScore)) * 100
        );
      }

      // Progress
      const progress = await Progress.findOne({ userId: studentId });
      let totalQuizScore = 0;
      let quizCount = 0;
      if (progress?.quizScores) {
        progress.quizScores.forEach((q) => {
          totalQuizScore += q.percentage;
          quizCount++;
        });
      }
      const avgQuiz = quizCount > 0 ? Math.round(totalQuizScore / quizCount) : 0;

      // Survey
      const susSurvey = await Survey.findOne({
        userId: studentId,
        type: "sus",
      }).sort({ createdAt: -1 });

      // Events
      const totalEvents = await AnalyticsEvent.countDocuments({ userId: studentId });
      const rotateEvents = await AnalyticsEvent.countDocuments({
        userId: studentId,
        type: "model_rotate",
      });
      const arEvents = await AnalyticsEvent.countDocuments({
        userId: studentId,
        type: "ar_launch",
      });

      rows.push([
        student.participantId || "ANON",
        student.studyGroup || "none",
        student.studentProfile?.grade || "Class 10",
        preScore !== null ? `${preScore}` : "N/A",
        postScore !== null ? `${postScore}` : "N/A",
        `${normalizedGain}`,
        `${avgQuiz}`,
        `${progress?.learningTime || 0}`,
        `${progress?.completedLessons.length || 0}`,
        susSurvey?.calculatedScore !== undefined
          ? `${susSurvey.calculatedScore}`
          : "N/A",
        `${totalEvents}`,
        `${rotateEvents}`,
        `${arEvents}`,
      ]);
    }

    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="anonymized_research_study_export.csv"'
    );
    res.send(csvContent);
  } catch (err) {
    next(err);
  }
});

export default router;

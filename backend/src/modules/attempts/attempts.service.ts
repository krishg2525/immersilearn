import { Attempt } from "../../models/Attempt.js";
import { getOrCreateProgress } from "../progress/progress.service.js";

export async function recordAttempt(
  userId: string,
  data: {
    kind?: "quiz" | "pretest" | "posttest";
    quizId: string;
    lessonId?: string;
    answers?: Array<{
      questionId: string | number;
      selectedOption: number;
      isCorrect?: boolean;
    }>;
    score: number;
    total: number;
    percentage?: number;
    durationSeconds?: number;
  }
) {
  const percentage =
    data.percentage !== undefined
      ? data.percentage
      : Math.round((data.score / data.total) * 100);

  const attempt = await Attempt.create({
    userId,
    kind: data.kind || "quiz",
    quizId: data.quizId,
    lessonId: data.lessonId,
    answers: data.answers || [],
    score: data.score,
    total: data.total,
    percentage,
    durationSeconds: data.durationSeconds || 0,
  });

  // If this is a regular course quiz, also sync into Progress model
  if (data.kind === "quiz" || !data.kind) {
    const progress = await getOrCreateProgress(userId);
    const existing = progress.quizScores.get(data.quizId);

    // Keep highest score or most recent
    if (!existing || percentage >= existing.percentage) {
      progress.quizScores.set(data.quizId, {
        score: data.score,
        total: data.total,
        percentage,
        completedAt: new Date().toISOString().split("T")[0],
      });
    }

    if (data.durationSeconds && data.durationSeconds > 0) {
      progress.learningTime += Math.round(data.durationSeconds / 60);
    }

    await progress.save();
  }

  return attempt;
}

export async function getAttempts(
  userId: string,
  filter?: { quizId?: string; lessonId?: string; kind?: string }
) {
  const query: Record<string, unknown> = { userId };
  if (filter?.quizId) query.quizId = filter.quizId;
  if (filter?.lessonId) query.lessonId = filter.lessonId;
  if (filter?.kind) query.kind = filter.kind;

  return Attempt.find(query).sort({ createdAt: -1 }).limit(50);
}

import { Progress, IProgress } from "../../models/Progress.js";

export async function getOrCreateProgress(userId: string): Promise<IProgress> {
  let progress = await Progress.findOne({ userId });
  if (!progress) {
    progress = await Progress.create({
      userId,
      enrolledCourses: ["human-body"],
      completedCourses: [],
      completedLessons: [],
      currentLessons: new Map([["human-body", "hb-1"]]),
      quizScores: new Map(),
      learningTime: 0,
      lastAccessed: new Map([["human-body", new Date().toISOString()]]),
      streakCount: 1,
      lastActiveDate: new Date().toISOString().split("T")[0],
      badges: ["First Step"],
    });
  }
  return progress;
}

export async function getProgress(userId: string) {
  const progress = await getOrCreateProgress(userId);
  return progress.toFrontendJSON();
}

export async function getProgressSummary(userId: string) {
  const progress = await getOrCreateProgress(userId);

  let totalScore = 0;
  let scoreCount = 0;
  if (progress.quizScores) {
    progress.quizScores.forEach((entry) => {
      totalScore += entry.percentage;
      scoreCount++;
    });
  }
  const avgQuizScore = scoreCount > 0 ? Math.round(totalScore / scoreCount) : 0;

  return {
    completedLessonsCount: progress.completedLessons.length,
    completedCoursesCount: progress.completedCourses.length,
    enrolledCoursesCount: progress.enrolledCourses.length,
    avgQuizScore,
    totalStudyTimeMinutes: progress.learningTime,
    currentStreak: progress.streakCount,
    badges: progress.badges,
  };
}

export async function enrollCourse(userId: string, courseId: string) {
  const progress = await getOrCreateProgress(userId);
  if (!progress.enrolledCourses.includes(courseId)) {
    progress.enrolledCourses.push(courseId);
    progress.lastAccessed.set(courseId, new Date().toISOString());
    await progress.save();
  }
  return progress.toFrontendJSON();
}

export async function updateLessonProgress(
  userId: string,
  lessonId: string,
  data: {
    courseId?: string;
    status?: "completed" | "in-progress" | "not-started";
    timeSpentSeconds?: number;
    modesUsed?: string[];
  }
) {
  const progress = await getOrCreateProgress(userId);

  if (data.status === "completed") {
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }
  }

  if (data.courseId) {
    progress.lastAccessed.set(data.courseId, new Date().toISOString());
    progress.currentLessons.set(data.courseId, lessonId);
  }

  if (data.timeSpentSeconds && data.timeSpentSeconds > 0) {
    progress.learningTime += Math.round(data.timeSpentSeconds / 60);
  }

  // Update daily streak
  const today = new Date().toISOString().split("T")[0];
  if (progress.lastActiveDate !== today) {
    const lastDate = new Date(progress.lastActiveDate);
    const currDate = new Date(today);
    const diffDays = Math.round(
      (currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24)
    );

    if (diffDays === 1) {
      progress.streakCount += 1;
    } else if (diffDays > 1) {
      progress.streakCount = 1;
    }
    progress.lastActiveDate = today;
  }

  await progress.save();
  return progress.toFrontendJSON();
}

export async function completeCourse(userId: string, courseId: string) {
  const progress = await getOrCreateProgress(userId);
  if (!progress.completedCourses.includes(courseId)) {
    progress.completedCourses.push(courseId);
    await progress.save();
  }
  return progress.toFrontendJSON();
}

export async function setCurrentLesson(
  userId: string,
  courseId: string,
  lessonId: string
) {
  const progress = await getOrCreateProgress(userId);
  progress.currentLessons.set(courseId, lessonId);
  progress.lastAccessed.set(courseId, new Date().toISOString());
  await progress.save();
  return progress.toFrontendJSON();
}

export async function addLearningTime(userId: string, minutes: number) {
  const progress = await getOrCreateProgress(userId);
  progress.learningTime += minutes;
  await progress.save();
  return progress.toFrontendJSON();
}

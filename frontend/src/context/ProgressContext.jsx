import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { progressAPI, attemptsAPI } from "@/lib/api";
import courses from "@/data/courses";
import { getLessonsByCourse } from "@/data/lessons";

const PROGRESS_CONTEXT_KEY = Symbol.for("immersilearn.ProgressContext");
const ProgressContext =
  globalThis[PROGRESS_CONTEXT_KEY] ||
  (globalThis[PROGRESS_CONTEXT_KEY] = createContext(null));

const availableCourseIds = new Set(courses.filter((c) => c.isAvailable !== false).map((c) => c.id));
const availableLessonIds = new Set(
  courses
    .filter((c) => c.isAvailable !== false)
    .flatMap((c) => getLessonsByCourse(c.id).map((l) => l.id))
);

function sanitizeProgress(raw) {
  if (!raw) return EMPTY_PROGRESS;
  return {
    ...raw,
    enrolledCourses: (raw.enrolledCourses || []).filter((id) => availableCourseIds.has(id)),
    completedCourses: (raw.completedCourses || []).filter((id) => availableCourseIds.has(id)),
    completedLessons: (raw.completedLessons || []).filter((id) => availableLessonIds.has(id)),
    streakCount: raw.streakCount || 1,
  };
}

const EMPTY_PROGRESS = {
  enrolledCourses: [],
  completedCourses: [],
  completedLessons: [],
  currentLessons: {},
  quizScores: {},
  learningTime: 0,
  lastAccessed: {},
  streakCount: 1,
};

const DEFAULT_DEMO_PROGRESS = {
  enrolledCourses: ["human-body"],
  completedCourses: [],
  completedLessons: ["hb-1", "hb-2", "hb-3"],
  currentLessons: {
    "human-body": "hb-4",
  },
  quizScores: {
    "human-body-quiz": { score: 5, total: 6, percentage: 83, completedAt: "2026-09-28" },
  },
  learningTime: 120, // minutes
  lastAccessed: {
    "human-body": "2026-09-28",
  },
  streakCount: 3,
};

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id || null;

  const loadProgressForUser = useCallback((uid) => {
    if (!uid) return EMPTY_PROGRESS;
    try {
      const stored = localStorage.getItem(`immersilearn-progress-${uid}`);
      if (stored) {
        return sanitizeProgress(JSON.parse(stored));
      }
      if (uid === "user-1") {
        return DEFAULT_DEMO_PROGRESS;
      }
      return EMPTY_PROGRESS;
    } catch {
      return uid === "user-1" ? DEFAULT_DEMO_PROGRESS : EMPTY_PROGRESS;
    }
  }, []);

  const [prevUserId, setPrevUserId] = useState(userId);
  const [progress, setProgress] = useState(() => loadProgressForUser(userId));

  if (prevUserId !== userId) {
    setPrevUserId(userId);
    setProgress(loadProgressForUser(userId));
  }

  // Hydrate from backend API when user changes or mounts
  useEffect(() => {
    let active = true;
    if (userId && userId !== "user-1") {
      progressAPI
        .getProgress()
        .then((res) => {
          if (active && res?.progress) {
            setProgress(sanitizeProgress(res.progress));
          }
        })
        .catch(() => {
          // Offline fallback is already loaded
        });
    }
    return () => {
      active = false;
    };
  }, [userId]);

  // Persist progress to user-specific localStorage key
  useEffect(() => {
    if (userId) {
      localStorage.setItem(`immersilearn-progress-${userId}`, JSON.stringify(progress));
    }
  }, [userId, progress]);

  const enrollInCourse = useCallback((courseId) => {
    setProgress((prev) => ({
      ...prev,
      enrolledCourses: prev.enrolledCourses.includes(courseId)
        ? prev.enrolledCourses
        : [...prev.enrolledCourses, courseId],
    }));

    progressAPI.enroll(courseId).catch(() => {});
  }, []);

  const completeLesson = useCallback((lessonId, courseId) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
      lastAccessed: {
        ...prev.lastAccessed,
        [courseId]: new Date().toISOString().split("T")[0],
      },
    }));

    progressAPI
      .updateLesson(lessonId, { courseId, status: "completed" })
      .catch(() => {});
  }, []);

  const setCurrentLesson = useCallback((courseId, lessonId) => {
    setProgress((prev) => ({
      ...prev,
      currentLessons: { ...prev.currentLessons, [courseId]: lessonId },
      lastAccessed: {
        ...prev.lastAccessed,
        [courseId]: new Date().toISOString().split("T")[0],
      },
    }));

    progressAPI.setCurrentLesson(courseId, lessonId).catch(() => {});
  }, []);

  const saveQuizScore = useCallback((quizId, score, total) => {
    const percentage = Math.round((score / total) * 100);
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizId]: {
          score,
          total,
          percentage,
          completedAt: new Date().toISOString().split("T")[0],
        },
      },
    }));

    attemptsAPI
      .create({
        quizId,
        score,
        total,
        percentage,
        kind: "quiz",
      })
      .catch(() => {});
  }, []);

  const addLearningTime = useCallback((minutes) => {
    setProgress((prev) => ({
      ...prev,
      learningTime: prev.learningTime + minutes,
    }));

    progressAPI.addLearningTime(minutes).catch(() => {});
  }, []);

  const completeCourse = useCallback((courseId) => {
    setProgress((prev) => ({
      ...prev,
      completedCourses: prev.completedCourses.includes(courseId)
        ? prev.completedCourses
        : [...prev.completedCourses, courseId],
    }));

    progressAPI.completeCourse(courseId).catch(() => {});
  }, []);

  const isLessonCompleted = useCallback(
    (lessonId) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons]
  );

  const isCourseEnrolled = useCallback(
    (courseId) => progress.enrolledCourses.includes(courseId),
    [progress.enrolledCourses]
  );

  const getAverageQuizScore = useCallback(() => {
    const scores = Object.values(progress.quizScores);
    if (scores.length === 0) return 0;
    return Math.round(scores.reduce((sum, s) => sum + s.percentage, 0) / scores.length);
  }, [progress.quizScores]);

  const getOverallProgress = useCallback(() => {
    const activeEnrolled = courses.filter(
      (c) => c.isAvailable !== false && progress.enrolledCourses.includes(c.id)
    );
    if (activeEnrolled.length === 0) return 0;

    let totalLessonsCount = 0;
    let completedLessonsCount = 0;

    activeEnrolled.forEach((course) => {
      const courseLessons = getLessonsByCourse(course.id);
      const total = courseLessons.length || course.totalLessons || 1;
      totalLessonsCount += total;
      completedLessonsCount += courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
    });

    if (totalLessonsCount === 0) return 0;
    return Math.round((completedLessonsCount / totalLessonsCount) * 100);
  }, [progress.enrolledCourses, progress.completedLessons]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        enrollInCourse,
        completeLesson,
        setCurrentLesson,
        saveQuizScore,
        addLearningTime,
        completeCourse,
        isLessonCompleted,
        isCourseEnrolled,
        getAverageQuizScore,
        getOverallProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
}

export default ProgressContext;

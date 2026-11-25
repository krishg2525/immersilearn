/**
 * Unified Curriculum Registry
 *
 * Central access point for Board -> Class -> Course -> Chapter -> Topic -> Lesson -> Quiz hierarchy.
 */

import { BOARDS, getBoardById } from "./boards.js";
import { cbseClass9Curriculum } from "./cbseClass9.js";
import { cbseClass10Curriculum } from "./cbseClass10.js";
import { icseClass9Curriculum } from "./icseClass9.js";
import { icseClass10Curriculum } from "./icseClass10.js";

export { BOARDS, getBoardById };
export { cbseClass9Curriculum, cbseClass10Curriculum, icseClass9Curriculum, icseClass10Curriculum };

const allCurricula = [
  cbseClass9Curriculum,
  cbseClass10Curriculum,
  icseClass9Curriculum,
  icseClass10Curriculum,
];

/**
 * Returns all courses registered in the curriculum system across boards and classes.
 */
export function getAllCurriculumCourses() {
  return allCurricula
    .flatMap((curr) => curr.courses)
    .map((course) => {
      if (course.chapters && course.chapters.length > 0) {
        const lessonCount = course.chapters.reduce(
          (sum, ch) =>
            sum + (ch.topics || []).reduce((tSum, top) => tSum + (top.lessons || []).length, 0),
          0
        );
        return {
          ...course,
          totalLessons: lessonCount > 0 ? lessonCount : course.totalLessons,
        };
      }
      return course;
    });
}

/**
 * Filter courses by educational board (e.g., "CBSE") and grade ("Class 9" or "Class 10")
 */
export function getCurriculumByBoardAndGrade(board, grade) {
  const matches = allCurricula.filter(
    (c) =>
      (!board || board.toLowerCase() === "all" || c.board.toLowerCase() === board.toLowerCase()) &&
      (!grade || grade.toLowerCase() === "all" || c.grade.toLowerCase() === grade.toLowerCase())
  );
  return matches.flatMap((m) => m.courses);
}

/**
 * Find a curriculum course by its unique ID
 */
export function getCurriculumCourseById(courseId) {
  for (const curr of allCurricula) {
    const course = curr.courses.find((c) => c.id === courseId);
    if (course) return course;
  }
  return null;
}

/**
 * Returns all lessons belonging to a specific course (flattened across chapters and topics)
 */
export function getCurriculumLessonsByCourse(courseId) {
  const course = getCurriculumCourseById(courseId);
  if (!course || !course.chapters) return [];

  const lessons = [];
  course.chapters.forEach((chapter) => {
    (chapter.topics || []).forEach((topic) => {
      (topic.lessons || []).forEach((lesson) => {
        lessons.push({
          ...lesson,
          chapterName: chapter.title,
          topicName: topic.title,
        });
      });
    });
  });
  return lessons;
}

/**
 * Find a specific lesson by course ID and lesson ID
 */
export function getCurriculumLessonById(courseId, lessonId) {
  const lessons = getCurriculumLessonsByCourse(courseId);
  return lessons.find((l) => l.id === lessonId) || null;
}

/**
 * Syllabus course summary for a given grade
 */
export function getSyllabusComparison(grade = "Class 10") {
  const matchingCurricula = allCurricula.filter((c) => c.grade === grade);
  const cbseCourses = matchingCurricula.flatMap((c) => c.courses);

  return {
    grade,
    cbse: {
      board: "CBSE",
      coursesCount: cbseCourses.length,
      courses: cbseCourses.map((c) => ({ id: c.id, title: c.title, isAvailable: c.isAvailable })),
    },
  };
}

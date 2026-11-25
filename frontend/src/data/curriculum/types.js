/**
 * Curriculum Data Architecture Schemas & Documentation
 *
 * ImmersiLearn 7-Tier Hierarchy:
 * 1. Board       -> "CBSE"
 * 2. Class       -> "Class 9" | "Class 10"
 * 3. Course      -> e.g. "cbse-10-life-processes"
 * 4. Chapter     -> e.g. "chap-10-transportation"
 * 5. Topic       -> e.g. "topic-circulatory-system"
 * 6. Lesson      -> e.g. "lesson-heart-anatomy-3d"
 * 7. Quiz        -> e.g. "quiz-circulatory-system"
 */

/**
 * Standard Lesson Schema specification
 * @typedef {Object} Lesson
 * @property {string} id - Unique identifier (e.g., "hb-2" or "cbse-10-lp-heart")
 * @property {string} courseId - Parent course ID
 * @property {string} chapterId - Parent chapter ID
 * @property {string} topicId - Parent topic ID
 * @property {string} title - Human-readable lesson title
 * @property {string} duration - Estimated completion duration (e.g., "45 min")
 * @property {"3d-lesson"|"theory"|"interactive-lab"|"quiz"} type - Lesson format
 * @property {"not-started"|"in-progress"|"completed"|"locked"} status - Default status
 * @property {number} order - Ordering index within topic/chapter
 * @property {string} [modelId] - Pointer to model in models.js registry
 * @property {string} [quizId] - Pointer to quiz in quizzes.js registry
 * @property {string[]} objectives - Core learning objectives
 * @property {string[]} keyPoints - High-yield summary takeaways
 * @property {LessonTheory} [theory] - In-depth structured theory content
 */

/**
 * In-depth Theory Schema specification
 * @typedef {Object} LessonTheory
 * @property {string} summary - Conceptual overview
 * @property {Array<{id: string, title: string, content: string, keyPoints?: string[], callout?: string}>} sections - Pedagogical reading sections
 * @property {Array<{term: string, definition: string, context?: string}>} keyTerms - Vocabulary & definitions
 * @property {Array<{id: string, title: string, description: string, caption?: string}>} diagrams - Anatomical/scientific diagrams
 * @property {string[]} revisionNotes - High-yield exam revision bullets
 */

/**
 * Quiz Schema specification
 * @typedef {Object} Quiz
 * @property {string} id - Unique quiz ID
 * @property {string} courseId - Associated course ID
 * @property {string} [lessonId] - Associated lesson ID
 * @property {string} title - Assessment title
 * @property {string} description - Brief instructions
 * @property {number} totalQuestions - Total MCQ count
 * @property {number} passingScore - Passing threshold percentage (e.g., 60)
 * @property {Array<{id: string, question: string, options: string[], correctAnswer: number, explanation: string, difficulty?: "easy"|"medium"|"hard"}>} questions
 */

/**
 * 3D Model Registry Schema specification
 * @typedef {Object} ModelRegistryItem
 * @property {string} id - Unique model slug (e.g., "human-heart")
 * @property {string} name - Display name
 * @property {string} subject - e.g. "Biology"
 * @property {string} description - Detailed anatomical description
 * @property {string} modelPath - Relative path to GLB file in public/
 * @property {string} thumbnail - Preview image path
 * @property {boolean} available - Whether asset is implemented and loadable
 * @property {boolean} arAvailable - AR WebXR compatibility
 * @property {boolean} vrAvailable - VR WebXR compatibility
 * @property {Array<{label: string, position: [number, number, number], title?: string, description?: string}>} annotations - 3D spatial pin markers
 */

export const CURRICULUM_BOARDS = {
  CBSE: "CBSE",
};

export const CURRICULUM_CLASSES = {
  CLASS_9: "Class 9",
  CLASS_10: "Class 10",
};

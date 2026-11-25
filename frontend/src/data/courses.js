const baseCourses = [
  {
    id: "human-body",
    title: "Human Body",
    subject: "Biology",
    grade: "Class 10",
    board: "CBSE",
    difficulty: "Intermediate",
    duration: "6 hours",
    instructor: "Dr. Ananya Sharma",
    description: "Explore the marvels of the human body through interactive 3D models. Learn about the circulatory, digestive, and respiratory systems in an immersive experience.",
    thumbnail: null,
    totalLessons: 8,
    completedLessons: 0,
    progress: 0,
    enrolled: false,
    isAvailable: true,
    hasAR: true,
    hasVR: true,
    tags: ["Biology", "Anatomy", "3D Models", "CBSE"],
    objectives: [
      "Understand the major organ systems",
      "Identify key organs and their functions",
      "Explore 3D models of the heart, lungs, and digestive tract",
      "Complete interactive quizzes on each system",
    ],
  },
  {
    id: "solar-system",
    title: "Solar System",
    subject: "Astronomy",
    grade: "Class 9",
    board: "CBSE",
    difficulty: "Beginner",
    duration: "4 hours",
    instructor: "Prof. Raj Patel",
    description: "Journey through our solar system and explore each planet in stunning 3D. Understand planetary orbits, compositions, and unique characteristics.",
    thumbnail: null,
    totalLessons: 10,
    completedLessons: 0,
    progress: 0,
    enrolled: false,
    isAvailable: false,
    hasAR: true,
    hasVR: true,
    tags: ["Astronomy", "Space", "Planets", "CBSE"],
    objectives: [
      "Learn about each planet in the solar system",
      "Understand orbital mechanics",
      "Explore planetary compositions in 3D",
      "Compare sizes and distances of planets",
    ],
  },
  {
    id: "cell-biology",
    title: "Cell Biology",
    subject: "Biology",
    grade: "Class 9",
    board: "CBSE",
    difficulty: "Advanced",
    duration: "5 hours",
    instructor: "Dr. Meera Iyer",
    description: "Dive deep into the microscopic world of cells. Explore organelles, cell division, and cellular processes through detailed 3D visualizations.",
    thumbnail: null,
    totalLessons: 7,
    completedLessons: 0,
    progress: 0,
    enrolled: false,
    isAvailable: false,
    hasAR: true,
    hasVR: true,
    tags: ["Biology", "Cells", "Microscopy", "CBSE"],
    objectives: [
      "Identify all major cell organelles",
      "Understand cell division processes",
      "Compare plant and animal cells",
      "Explore cellular respiration in 3D",
    ],
  },
  {
    id: "digestive-system",
    title: "Digestive System",
    subject: "Biology",
    grade: "Class 10",
    board: "CBSE",
    difficulty: "Intermediate",
    duration: "3 hours",
    instructor: "Dr. Ananya Sharma",
    description: "Follow the journey of food from ingestion to absorption. Interactive 3D models reveal the structure and function of each digestive organ.",
    thumbnail: null,
    totalLessons: 6,
    completedLessons: 0,
    progress: 0,
    enrolled: false,
    isAvailable: false,
    hasAR: false,
    hasVR: true,
    tags: ["Biology", "Anatomy", "Digestion", "CBSE"],
    objectives: [
      "Trace the path of food through the digestive system",
      "Understand enzyme functions",
      "Explore 3D models of digestive organs",
      "Learn about nutrient absorption",
    ],
  },
  {
    id: "respiratory-system",
    title: "Respiratory System",
    subject: "Biology",
    grade: "Class 10",
    board: "CBSE",
    difficulty: "Intermediate",
    duration: "3.5 hours",
    instructor: "Dr. Vikram Singh",
    description: "Breathe life into your understanding of respiration. Explore the lungs, diaphragm, and gas exchange mechanisms in immersive 3D.",
    thumbnail: null,
    totalLessons: 5,
    completedLessons: 0,
    progress: 0,
    enrolled: false,
    isAvailable: false,
    hasAR: true,
    hasVR: false,
    tags: ["Biology", "Anatomy", "Respiration", "CBSE"],
    objectives: [
      "Understand the mechanics of breathing",
      "Explore lung structure in 3D",
      "Learn about gas exchange at the alveoli",
      "Study respiratory disorders",
    ],
  },
  {
    id: "electricity-circuits",
    title: "Electricity and Circuits",
    subject: "Physics",
    grade: "Class 10",
    board: "CBSE",
    difficulty: "Intermediate",
    duration: "4 hours",
    instructor: "Prof. Sanjay Kumar",
    description: "Build and explore electric circuits in 3D. Understand voltage, current, resistance, and circuit components through interactive experiments.",
    thumbnail: null,
    totalLessons: 8,
    completedLessons: 0,
    progress: 0,
    enrolled: false,
    isAvailable: false,
    hasAR: true,
    hasVR: true,
    tags: ["Physics", "Circuits", "Electricity", "CBSE"],
    objectives: [
      "Understand basic circuit components",
      "Build series and parallel circuits",
      "Measure voltage, current, and resistance",
      "Explore Ohm's law through experiments",
    ],
  },
];

import { getAllCurriculumCourses } from "./curriculum/index.js";

// Merge base courses with data-driven curriculum courses without duplicating IDs
const curriculumCourses = getAllCurriculumCourses();
const existingIds = new Set(baseCourses.map((c) => c.id));
const mergedCurriculum = curriculumCourses.filter((c) => !existingIds.has(c.id));

export const courses = [...baseCourses, ...mergedCurriculum];
export default courses;

export function getCourseById(id) {
  return courses.find((c) => c.id === id) || null;
}

export function getEnrolledCourses() {
  return courses.filter((c) => c.enrolled);
}

export function getCoursesBySubject(subject) {
  return courses.filter((c) => c.subject === subject);
}

export function getCoursesByBoard(board) {
  if (!board || board === "all") return courses;
  return courses.filter((c) => c.board && c.board.toLowerCase() === board.toLowerCase());
}

export function getSubjects() {
  return [...new Set(courses.map((c) => c.subject))];
}

export function getGrades() {
  return [...new Set(courses.map((c) => c.grade))];
}

export function getBoards() {
  const boards = courses.map((c) => c.board).filter(Boolean);
  return [...new Set(boards)];
}

export function getDifficulties() {
  return [...new Set(courses.map((c) => c.difficulty))];
}

/**
 * Board Profiles & Syllabus Alignment Reference
 *
 * Details the prescribed syllabus standards for Central Board of Secondary Education (CBSE).
 */

export const BOARDS = [
  {
    id: "CBSE",
    code: "cbse",
    name: "Central Board of Secondary Education",
    shortName: "CBSE",
    description: "National curriculum prescribed by NCERT focusing on conceptual understanding, integrated science themes, and competitive exam foundations (NEET/JEE).",
    officialCouncil: "Ministry of Education, Government of India",
    standardReference: "NCERT Science Class 9 & Class 10 (Rationalised 2024–2026)",
    assessmentStyle: "Assertion-Reasoning, Case-Based Studies, Application MCQs, Short & Long Explanatory Answers",
    class9Themes: ["Organization in the Living World (Cells & Tissues)", "Food Production & Resources", "Plant Physiology", "Human Anatomy"],
    class10Themes: ["World of Living (Life Processes, Control & Coordination, Reproduction, Heredity, Our Environment)", "Circulatory & Excretory Systems", "Nervous System & Endocrine"],
    distinctives: [
      "Integrated under broader 'Science' subject code (086)",
      "Focus on physiological flow and biochemical reasoning",
      "Emphasis on experimental activities and lab manuals",
    ],
  },
];

export function getBoardById(id) {
  return BOARDS.find((b) => b.id.toUpperCase() === id.toUpperCase()) || BOARDS[0];
}

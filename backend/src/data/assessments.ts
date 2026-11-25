export interface AssessmentQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  topic: string;
}

export interface AssessmentData {
  id: string;
  title: string;
  description: string;
  timeLimitMinutes: number;
  questions: AssessmentQuestion[];
}

export const ASSESSMENTS: Record<string, AssessmentData> = {
  "pre-test-science-10": {
    id: "pre-test-science-10",
    title: "Class 10 Science Spatial Baseline Pre-Test",
    description: "Assessment to measure prior conceptual knowledge in anatomy, cell biology, and electric circuits.",
    timeLimitMinutes: 15,
    questions: [
      {
        id: 1,
        question: "Which chamber of the human heart pumps oxygenated blood into the aorta?",
        options: ["Right Atrium", "Right Ventricle", "Left Atrium", "Left Ventricle"],
        correctAnswer: 3,
        topic: "Human Anatomy",
      },
      {
        id: 2,
        question: "Which organelle is known as the powerhouse of the eukaryotic cell?",
        options: ["Golgi Apparatus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"],
        correctAnswer: 1,
        topic: "Cell Biology",
      },
      {
        id: 3,
        question: "In a series circuit, what remains constant across all connected components?",
        options: ["Voltage", "Current", "Resistance", "Power"],
        correctAnswer: 1,
        topic: "Electricity",
      },
      {
        id: 4,
        question: "Where does the primary absorption of digested nutrients occur in the human body?",
        options: ["Stomach", "Large Intestine", "Small Intestine (Villi)", "Esophagus"],
        correctAnswer: 2,
        topic: "Digestive System",
      },
      {
        id: 5,
        question: "What gas exchange process occurs in the microscopic alveoli of the lungs?",
        options: ["Oxygen leaves blood, Carbon dioxide enters", "Oxygen enters blood, Carbon dioxide leaves", "Nitrogen is absorbed into capillaries", "Glucose is oxidized into steam"],
        correctAnswer: 1,
        topic: "Respiratory System",
      },
    ],
  },
  "post-test-science-10": {
    id: "post-test-science-10",
    title: "Class 10 Science Spatial Post-Intervention Test",
    description: "Post-intervention assessment to calculate spatial reasoning gain and concept mastery.",
    timeLimitMinutes: 15,
    questions: [
      {
        id: 1,
        question: "The bicuspid (mitral) valve prevents backflow of blood between which two chambers?",
        options: ["Left atrium and left ventricle", "Right atrium and right ventricle", "Left ventricle and aorta", "Right ventricle and pulmonary artery"],
        correctAnswer: 0,
        topic: "Human Anatomy",
      },
      {
        id: 2,
        question: "What is the primary function of the cristae folds inside mitochondria?",
        options: ["Store DNA", "Increase surface area for ATP synthesis", "Synthesize ribosomal RNA", "Digest waste materials"],
        correctAnswer: 1,
        topic: "Cell Biology",
      },
      {
        id: 3,
        question: "According to Ohm's Law (V = IR), if resistance doubles while voltage remains constant, current will:",
        options: ["Double", "Be halved", "Remain unchanged", "Quadruple"],
        correctAnswer: 1,
        topic: "Electricity",
      },
      {
        id: 4,
        question: "Bile juice is produced in the _______ and stored in the _______.",
        options: ["Pancreas, Liver", "Liver, Gallbladder", "Stomach, Pancreas", "Gallbladder, Duodenum"],
        correctAnswer: 1,
        topic: "Digestive System",
      },
      {
        id: 5,
        question: "During inhalation, what happens to the diaphragm and thoracic cavity volume?",
        options: ["Diaphragm relaxes/domes up, volume decreases", "Diaphragm contracts/flattens, volume increases", "Diaphragm contracts/flattens, volume decreases", "Diaphragm relaxes, volume increases"],
        correctAnswer: 1,
        topic: "Respiratory System",
      },
    ],
  },
};

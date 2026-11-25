const quizzes = {
  "human-body-quiz": {
    id: "human-body-quiz",
    courseId: "human-body",
    title: "Human Body Quiz",
    description: "Test your knowledge of the human body's organ systems.",
    totalQuestions: 8,
    passingScore: 60,
    questions: [
      {
        id: "hbq-1",
        question: "How many chambers does the human heart have?",
        options: ["Two", "Three", "Four", "Five"],
        correctAnswer: 2,
        explanation: "The human heart has four chambers: two atria (upper) and two ventricles (lower).",
      },
      {
        id: "hbq-2",
        question: "Where does most nutrient absorption occur in the digestive system?",
        options: ["Stomach", "Small intestine", "Large intestine", "Esophagus"],
        correctAnswer: 1,
        explanation: "The small intestine is where most nutrient absorption occurs, thanks to its large surface area created by villi.",
      },
      {
        id: "hbq-3",
        question: "What is the primary function of the alveoli in the lungs?",
        options: ["Filter air", "Produce mucus", "Gas exchange", "Warm incoming air"],
        correctAnswer: 2,
        explanation: "Alveoli are tiny air sacs in the lungs where oxygen and carbon dioxide are exchanged between the air and blood.",
      },
      {
        id: "hbq-4",
        question: "How many bones does an adult human body have?",
        options: ["186", "196", "206", "216"],
        correctAnswer: 2,
        explanation: "An adult human body has 206 bones. Babies are born with about 270 bones, but many fuse together as they grow.",
      },
      {
        id: "hbq-5",
        question: "What does the circulatory system transport throughout the body?",
        options: ["Only oxygen", "Only nutrients", "Blood carrying oxygen, nutrients, and waste", "Only waste products"],
        correctAnswer: 2,
        explanation: "The circulatory system transports blood, which carries oxygen, nutrients, hormones, and waste products throughout the body.",
      },
      {
        id: "hbq-6",
        question: "Which organ produces bile for digestion?",
        options: ["Stomach", "Pancreas", "Liver", "Gallbladder"],
        correctAnswer: 2,
        explanation: "The liver produces bile, which is stored in the gallbladder and released to help digest fats.",
      },
      {
        id: "hbq-7",
        question: "What is homeostasis?",
        options: [
          "The study of homes",
          "The body's ability to maintain stable internal conditions",
          "A type of bone disorder",
          "The process of breathing",
        ],
        correctAnswer: 1,
        explanation: "Homeostasis is the body's ability to maintain stable internal conditions despite changes in the external environment.",
      },
      {
        id: "hbq-8",
        question: "Which part of the nervous system includes the brain and spinal cord?",
        options: ["Peripheral nervous system", "Autonomic nervous system", "Central nervous system", "Somatic nervous system"],
        correctAnswer: 2,
        explanation: "The central nervous system (CNS) consists of the brain and spinal cord, which process and coordinate information.",
      },
    ],
  },
  "cell-biology-quiz": {
    id: "cell-biology-quiz",
    courseId: "cell-biology",
    title: "Cell Biology Quiz",
    description: "Test your knowledge of cell structure and function.",
    totalQuestions: 6,
    passingScore: 60,
    questions: [
      {
        id: "cbq-1",
        question: "Which organelle is known as the 'powerhouse of the cell'?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
        correctAnswer: 2,
        explanation: "Mitochondria produce ATP through cellular respiration, earning them the nickname 'powerhouse of the cell'.",
      },
      {
        id: "cbq-2",
        question: "What is the main function of the cell membrane?",
        options: [
          "Energy production",
          "DNA storage",
          "Controlling what enters and exits the cell",
          "Protein synthesis",
        ],
        correctAnswer: 2,
        explanation: "The cell membrane is a selective barrier that controls the movement of substances in and out of the cell.",
      },
      {
        id: "cbq-3",
        question: "How many daughter cells does mitosis produce?",
        options: ["One", "Two", "Three", "Four"],
        correctAnswer: 1,
        explanation: "Mitosis produces two identical daughter cells, each with the same number of chromosomes as the parent cell.",
      },
      {
        id: "cbq-4",
        question: "What type of cell division produces gametes (sex cells)?",
        options: ["Mitosis", "Meiosis", "Binary fission", "Budding"],
        correctAnswer: 1,
        explanation: "Meiosis produces four genetically unique daughter cells (gametes) with half the number of chromosomes.",
      },
      {
        id: "cbq-5",
        question: "Where does cellular respiration primarily occur?",
        options: ["Nucleus", "Cell membrane", "Mitochondria", "Ribosomes"],
        correctAnswer: 2,
        explanation: "Cellular respiration primarily occurs in the mitochondria, where glucose is converted to ATP.",
      },
      {
        id: "cbq-6",
        question: "What is the basic unit of life?",
        options: ["Atom", "Molecule", "Cell", "Organ"],
        correctAnswer: 2,
        explanation: "The cell is the basic structural and functional unit of all living organisms.",
      },
    ],
  },
  "solar-system-quiz": {
    id: "solar-system-quiz",
    courseId: "solar-system",
    title: "Solar System Quiz",
    description: "Test your knowledge of the solar system.",
    totalQuestions: 6,
    passingScore: 60,
    questions: [
      {
        id: "ssq-1",
        question: "Which planet is the largest in our solar system?",
        options: ["Saturn", "Jupiter", "Neptune", "Uranus"],
        correctAnswer: 1,
        explanation: "Jupiter is the largest planet, with a mass more than twice that of all other planets combined.",
      },
      {
        id: "ssq-2",
        question: "How many planets are in our solar system?",
        options: ["7", "8", "9", "10"],
        correctAnswer: 1,
        explanation: "There are 8 recognized planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.",
      },
      {
        id: "ssq-3",
        question: "What shape are planetary orbits?",
        options: ["Circular", "Elliptical", "Square", "Triangular"],
        correctAnswer: 1,
        explanation: "Planetary orbits are elliptical (oval-shaped), as described by Kepler's first law of planetary motion.",
      },
      {
        id: "ssq-4",
        question: "Which planet is known for its prominent ring system?",
        options: ["Jupiter", "Uranus", "Saturn", "Neptune"],
        correctAnswer: 2,
        explanation: "While several planets have rings, Saturn is famous for its prominent and visible ring system made of ice and rock.",
      },
      {
        id: "ssq-5",
        question: "What force keeps planets in orbit around the Sun?",
        options: ["Magnetism", "Friction", "Gravity", "Inertia"],
        correctAnswer: 2,
        explanation: "Gravity is the force that keeps planets in orbit around the Sun.",
      },
      {
        id: "ssq-6",
        question: "Which was the first crewed mission to land on the Moon?",
        options: ["Apollo 10", "Apollo 11", "Apollo 13", "Gemini 7"],
        correctAnswer: 1,
        explanation: "Apollo 11, in 1969, was the first crewed mission to successfully land on the Moon.",
      },
    ],
  },
  "digestive-system-quiz": {
    id: "digestive-system-quiz",
    courseId: "digestive-system",
    title: "Digestive System Quiz",
    description: "Test your knowledge of the digestive system.",
    totalQuestions: 5,
    passingScore: 60,
    questions: [
      {
        id: "dsq-1",
        question: "Where does digestion begin?",
        options: ["Stomach", "Small intestine", "Mouth", "Esophagus"],
        correctAnswer: 2,
        explanation: "Digestion begins in the mouth, where teeth mechanically break down food and saliva starts chemical digestion.",
      },
      {
        id: "dsq-2",
        question: "Approximately how long is the human digestive tract?",
        options: ["10 feet", "20 feet", "30 feet", "40 feet"],
        correctAnswer: 2,
        explanation: "The human digestive tract is approximately 30 feet (9 meters) long from mouth to anus.",
      },
      {
        id: "dsq-3",
        question: "What does the stomach use to break down food?",
        options: ["Bile", "Hydrochloric acid and enzymes", "Saliva", "Water only"],
        correctAnswer: 1,
        explanation: "The stomach uses hydrochloric acid and enzymes like pepsin to break down food.",
      },
      {
        id: "dsq-4",
        question: "Which organ stores bile produced by the liver?",
        options: ["Pancreas", "Appendix", "Gallbladder", "Spleen"],
        correctAnswer: 2,
        explanation: "The gallbladder stores and concentrates bile produced by the liver until it is needed for fat digestion.",
      },
      {
        id: "dsq-5",
        question: "What is the primary function of the large intestine?",
        options: ["Protein digestion", "Fat absorption", "Water absorption", "Enzyme production"],
        correctAnswer: 2,
        explanation: "The large intestine primarily absorbs water and electrolytes from the remaining food matter.",
      },
    ],
  },
  "respiratory-system-quiz": {
    id: "respiratory-system-quiz",
    courseId: "respiratory-system",
    title: "Respiratory System Quiz",
    description: "Test your knowledge of the respiratory system.",
    totalQuestions: 5,
    passingScore: 60,
    questions: [
      {
        id: "rsq-1",
        question: "What muscle primarily controls breathing?",
        options: ["Intercostal muscles", "Diaphragm", "Abdominal muscles", "Pectoral muscles"],
        correctAnswer: 1,
        explanation: "The diaphragm is the primary muscle of respiration, contracting and flattening during inhalation.",
      },
      {
        id: "rsq-2",
        question: "How many alveoli are approximately in the lungs?",
        options: ["3 million", "30 million", "300 million", "3 billion"],
        correctAnswer: 2,
        explanation: "The lungs contain approximately 300 million alveoli, providing a huge surface area for gas exchange.",
      },
      {
        id: "rsq-3",
        question: "What protein in red blood cells carries oxygen?",
        options: ["Keratin", "Collagen", "Hemoglobin", "Insulin"],
        correctAnswer: 2,
        explanation: "Hemoglobin is the protein in red blood cells that binds to oxygen and transports it throughout the body.",
      },
      {
        id: "rsq-4",
        question: "How many lobes does the right lung have?",
        options: ["One", "Two", "Three", "Four"],
        correctAnswer: 2,
        explanation: "The right lung has three lobes (superior, middle, and inferior), while the left lung has only two.",
      },
      {
        id: "rsq-5",
        question: "What is a common cause of asthma symptoms?",
        options: ["Bone weakness", "Airway inflammation", "Kidney failure", "Low blood sugar"],
        correctAnswer: 1,
        explanation: "Asthma is caused by inflammation and narrowing of the airways, making it difficult to breathe.",
      },
    ],
  },
  "electricity-quiz": {
    id: "electricity-quiz",
    courseId: "electricity-circuits",
    title: "Electricity and Circuits Quiz",
    description: "Test your knowledge of electricity and circuits.",
    totalQuestions: 5,
    passingScore: 60,
    questions: [
      {
        id: "ecq-1",
        question: "What is the formula for Ohm's Law?",
        options: ["V = I + R", "V = I × R", "V = I / R", "V = I² × R"],
        correctAnswer: 1,
        explanation: "Ohm's Law states that Voltage (V) equals Current (I) multiplied by Resistance (R): V = IR.",
      },
      {
        id: "ecq-2",
        question: "In a series circuit, what happens to the current?",
        options: [
          "It increases at each component",
          "It stays the same throughout",
          "It decreases at each component",
          "It alternates direction",
        ],
        correctAnswer: 1,
        explanation: "In a series circuit, the current is the same at every point because there is only one path for current to flow.",
      },
      {
        id: "ecq-3",
        question: "What unit is used to measure electrical resistance?",
        options: ["Volts", "Amperes", "Ohms", "Watts"],
        correctAnswer: 2,
        explanation: "Electrical resistance is measured in Ohms (Ω), named after Georg Simon Ohm.",
      },
      {
        id: "ecq-4",
        question: "What does a resistor do in a circuit?",
        options: ["Stores energy", "Produces light", "Limits current flow", "Generates voltage"],
        correctAnswer: 2,
        explanation: "A resistor limits the flow of electric current in a circuit, converting electrical energy to heat.",
      },
      {
        id: "ecq-5",
        question: "In a parallel circuit, what stays the same across all branches?",
        options: ["Current", "Resistance", "Voltage", "Power"],
        correctAnswer: 2,
        explanation: "In a parallel circuit, the voltage across each branch is the same as the source voltage.",
      },
    ],
  },
};

import { curriculumQuizzes } from "./curriculum/curriculumQuizzes.js";
import { checkpointQuizzes } from "./curriculum/checkpointQuizzes.js";

export const allQuizzes = {
  ...quizzes,
  ...curriculumQuizzes,
  ...checkpointQuizzes,
};

export default allQuizzes;

export function getQuizById(quizId) {
  return allQuizzes[quizId] || null;
}

export function getQuizByCourse(courseId) {
  // Prefer course-level comprehensive capstone exam over quick checkpoints
  return (
    Object.values(allQuizzes).find((q) => q.courseId === courseId && !q.isCheckpoint) ||
    Object.values(allQuizzes).find((q) => q.courseId === courseId) ||
    null
  );
}

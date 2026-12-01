import mongoose from "mongoose";
import { connectDB } from "../db/connection.js";
import User from "../models/User.js";
import Quiz from "../models/Quiz.js";
import { Assignment } from "../models/Assignment.js";
import { hashPassword } from "../utils/password.js";
import { generateUniqueTeacherJoinCode } from "../utils/joinCode.js";

async function seed() {
  await connectDB();
  console.log("🌱 Seeding test accounts...");

  const passwordHash = await hashPassword("Password123");

  // 1. Seed Student Account
  let student = await User.findOne({ email: "student@immersilearn.com" });
  if (!student) {
    student = await User.create({
      name: "Krish Gupta (Student)",
      email: "student@immersilearn.com",
      passwordHash,
      role: "student",
      studentProfile: {
        grade: "Class 10",
        language: "English",
        board: "CBSE",
        learningGoal: "3D & Spatial Concept Mastery",
        subjects: ["Human Anatomy", "Cell Biology", "Physics"],
        dailyGoal: "30 mins/day",
      },
      joinedDate: new Date(),
    });
    console.log("✅ Created Student Account: student@immersilearn.com / Password123");
  } else {
    student.passwordHash = passwordHash;
    await student.save();
    console.log("🔄 Updated Student Account password: student@immersilearn.com / Password123");
  }

  // 2. Seed Teacher Account
  let teacher = await User.findOne({ email: "teacher@immersilearn.com" });
  if (!teacher) {
    const joinCode = await generateUniqueTeacherJoinCode();
    teacher = await User.create({
      name: "Dr. Rajesh Sharma (Educator)",
      email: "teacher@immersilearn.com",
      passwordHash,
      role: "teacher",
      join_code: joinCode,
      teacherProfile: {
        institution: "Delhi Public School, R.K. Puram",
        designation: "Senior STEM & Biology Educator",
        department: "Department of Life Sciences",
        teachingGrades: ["Class 9", "Class 10"],
        subjects: ["Human Anatomy", "Cell Biology"],
        teachingTools: ["3D Visual Models", "Interactive Simulations"],
        language: "English",
      },
      joinedDate: new Date(),
    });
    console.log(`✅ Created Teacher Account: teacher@immersilearn.com / Password123 (Join Code: ${joinCode})`);
  } else {
    teacher.passwordHash = passwordHash;
    if (!teacher.join_code) {
      teacher.join_code = await generateUniqueTeacherJoinCode();
    }
    await teacher.save();
    console.log(`🔄 Updated Teacher Account: teacher@immersilearn.com / Password123 (Join Code: ${teacher.join_code})`);
  }

  // Link student to teacher for demo
  student.teacher_id = teacher._id;
  student.linked_at = new Date();
  await student.save();
  console.log("🔗 Linked student to teacher.");

  // 3. Seed Sample Teacher Custom Quizzes (idempotent)
  const existingQuizCount = await Quiz.countDocuments({ teacherId: teacher._id });
  if (existingQuizCount === 0) {
    await Quiz.insertMany([
      {
        teacherId: teacher._id,
        title: "Cardiac Chambers & Double Circulation",
        description: "Inspect the 3D Human Heart model and answer diagnostic questions on systolic flow and valves.",
        subject: "Biology",
        modelId: "human-heart",
        modelName: "Human Heart",
        passingScore: 60,
        timeLimitMinutes: 10,
        isPublished: true,
        questions: [
          {
            id: "seed-q1",
            question: "Which chamber of the human heart has the thickest muscular wall to pump blood into the aorta?",
            options: ["Right Atrium", "Left Atrium", "Right Ventricle", "Left Ventricle"],
            correctAnswer: 3,
            explanation: "The Left Ventricle pumps oxygenated blood at high pressure (~120 mm Hg) throughout the systemic circulation.",
          },
          {
            id: "seed-q2",
            question: "Which blood vessel carries deoxygenated blood from the right ventricle to the lungs?",
            options: ["Aorta", "Pulmonary Artery", "Pulmonary Vein", "Superior Vena Cava"],
            correctAnswer: 1,
            explanation: "The Pulmonary Artery is the only artery in postnatal circulation that carries deoxygenated blood.",
          },
        ],
      },
      {
        teacherId: teacher._id,
        title: "Electric Circuits & Ohm's Law Check",
        description: "Verify your understanding of closed circuits, voltage sources, and resistance using the 3D Electric Circuit model.",
        subject: "Physics",
        modelId: "electric-circuit",
        modelName: "Electric Circuit",
        passingScore: 60,
        timeLimitMinutes: 10,
        isPublished: true,
        questions: [
          {
            id: "seed-q3",
            question: "According to Ohm's Law, if voltage is doubled across a constant resistor, the electric current will:",
            options: ["Halve", "Double", "Stay the same", "Drop to zero"],
            correctAnswer: 1,
            explanation: "Since V = IR and resistance R is constant, current I is directly proportional to potential difference V.",
          },
          {
            id: "seed-q4",
            question: "In a parallel circuit with three resistors, which physical quantity stays identical across every branch?",
            options: ["Current", "Resistance", "Potential Difference (Voltage)", "Power dissipated"],
            correctAnswer: 2,
            explanation: "All branches in a parallel combination are connected between the same two terminal nodes, sharing identical voltage.",
          },
        ],
      },
      {
        teacherId: teacher._id,
        title: "Human Eye & Refractive Defects",
        description: "Spatial assessment paired with the 3D Human Eye model covering cornea, retina, and corrective lenses.",
        subject: "Physics",
        modelId: "human-eye",
        modelName: "Human Eye",
        passingScore: 60,
        timeLimitMinutes: 10,
        isPublished: true,
        questions: [
          {
            id: "seed-q5",
            question: "Which corrective lens is prescribed to treat Myopia (near-sightedness)?",
            options: ["Convex lens", "Concave lens", "Plane glass", "Cylindrical mirror"],
            correctAnswer: 1,
            explanation: "A diverging (concave) lens shifts the focal point back onto the retina for distant objects.",
          },
          {
            id: "seed-q6",
            question: "Where is the inverted real image formed inside a normal human eye?",
            options: ["Cornea", "Iris", "Retina", "Ciliary body"],
            correctAnswer: 2,
            explanation: "Photoreceptor rods and cones on the retina receive the focused inverted image.",
          },
        ],
      },
    ]);
    console.log("📝 Seeded 3 Teacher Custom Quizzes.");
  }

  // 4. Seed Sample 3D Assignments (idempotent)
  const existingAsgCount = await Assignment.countDocuments({ teacherId: teacher._id });
  if (existingAsgCount === 0) {
    const dueNextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await Assignment.insertMany([
      {
        teacherId: teacher._id,
        title: "3D Cardiac Chamber & Valve Lab",
        subject: "Biology",
        modelId: "human-heart",
        modelName: "Human Heart",
        instructions: "Inspect the 3D Human Heart in Tabletop AR or 3D mode, review all 4 anatomical landmarks, and answer the spatial questions.",
        dueDate: dueNextWeek,
        status: "active",
        customQuestions: [
          {
            id: "asg-q1",
            question: "Which chamber receives oxygenated blood directly from the lungs via the pulmonary veins?",
            options: ["Right Atrium", "Left Atrium", "Right Ventricle", "Left Ventricle"],
            correctAnswer: 1,
            explanation: "Four pulmonary veins empty oxygenated blood into the Left Atrium.",
          },
        ],
        submissions: [{ studentId: student._id, status: "pending", maxScore: 100 }],
      },
      {
        teacherId: teacher._id,
        title: "Digestive System Pathway Inspection",
        subject: "Biology",
        modelId: "digestive-system",
        modelName: "Digestive System",
        instructions: "Trace the alimentary canal from esophagus to large intestine using the 3D Digestive System model.",
        dueDate: dueNextWeek,
        status: "active",
        customQuestions: [
          {
            id: "asg-q2",
            question: "Where does most chemical digestion and nutrient absorption via villi take place?",
            options: ["Esophagus", "Stomach", "Small Intestine", "Large Intestine"],
            correctAnswer: 2,
            explanation: "The small intestine's mucosal villi maximize surface area for nutrient absorption.",
          },
        ],
        submissions: [{ studentId: student._id, status: "pending", maxScore: 100 }],
      },
    ]);
    console.log("📋 Seeded 2 Teacher 3D Assignments.");
  }

  await mongoose.disconnect();
  console.log("✨ Seeding completed successfully!");
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});

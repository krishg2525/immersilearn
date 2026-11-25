import mongoose from "mongoose";
import { connectDB } from "../db/connection.js";
import User from "../models/User.js";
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

  await mongoose.disconnect();
  console.log("✨ Seeding completed successfully!");
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});

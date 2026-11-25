import mongoose from "mongoose";
import { connectDB } from "../db/connection.js";
import User from "../models/User.js";
import { signupTeacher, signupStudent, getMe, AppError } from "../modules/auth/auth.service.js";
import {
  getTeacherJoinCode,
  regenerateTeacherJoinCode,
  getStudentsRoster,
  unlinkStudentByTeacher,
  getTeacherAnalytics,
  exportStudentsCSV,
} from "../modules/teacher/teacher.service.js";
import { linkTeacherByCode, unlinkTeacher } from "../modules/student/student.service.js";
import { env } from "../config/env.js";
import { JOIN_CODE_CHARSET } from "../utils/joinCode.js";

async function runTests() {
  console.log("🚀 Starting Join Code & Isolation Test Suite...\n");
  await connectDB();

  const timestamp = Date.now();
  const teacherAEmail = `teacher.a.${timestamp}@immersilearn.test`;
  const teacherBEmail = `teacher.b.${timestamp}@immersilearn.test`;
  const student1Email = `student.1.${timestamp}@immersilearn.test`;
  const student2Email = `student.2.${timestamp}@immersilearn.test`;
  const student3Email = `student.3.${timestamp}@immersilearn.test`;
  const student4Email = `student.4.${timestamp}@immersilearn.test`;
  const student5Email = `student.5.${timestamp}@immersilearn.test`;
  const student6Email = `student.6.${timestamp}@immersilearn.test`;

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      console.log(`  ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${testName}`);
      failed++;
    }
  }

  try {
    // ─── Test 1: Teacher Signup & Unique Join Code Generation ─────────
    console.log("▶ [1] Testing Teacher Signup & Join Code Generation...");
    const { user: teacherA } = await signupTeacher({
      name: "Dr. Teacher A",
      email: teacherAEmail,
      password: "Password123!",
      institution: "Delhi Public School",
      invite_code: env.TEACHER_INVITE_CODE,
    });

    const { user: teacherB } = await signupTeacher({
      name: "Prof. Teacher B",
      email: teacherBEmail,
      password: "Password123!",
      institution: "Modern School",
      invite_code: env.TEACHER_INVITE_CODE,
    });

    const codeA = teacherA.join_code as string;
    const codeB = teacherB.join_code as string;

    assert(typeof codeA === "string" && codeA.length === 6, "Teacher A has a 6-character join_code");
    assert(typeof codeB === "string" && codeB.length === 6, "Teacher B has a 6-character join_code");
    assert(codeA !== codeB, "Teacher A and Teacher B have distinct unique join codes");

    // Verify all chars in codeA belong to unambiguous charset
    const validChars = codeA.split("").every((c) => JOIN_CODE_CHARSET.includes(c));
    assert(validChars, "Teacher join code strictly contains unambiguous characters (no 0, O, 1, I, L)");

    // ─── Test 2: Teacher Code Regeneration ───────────────────────────
    console.log("\n▶ [2] Testing Teacher Code Regeneration...");
    const newCodeA = await regenerateTeacherJoinCode(teacherA.id as string);
    assert(typeof newCodeA === "string" && newCodeA.length === 6, "Regenerated code is valid 6-char string");
    assert(newCodeA !== codeA, "Regenerated code is distinct from old code");

    const fetchedCodeA = await getTeacherJoinCode(teacherA.id as string);
    assert(fetchedCodeA === newCodeA, "getTeacherJoinCode returns the active regenerated code");

    // ─── Test 3: Student Signup with Valid Join Code ─────────────────
    console.log("\n▶ [3] Testing Student Signup with Valid Join Code...");
    const { user: student1, warning: warning1 } = await signupStudent({
      name: "Student One",
      email: student1Email,
      password: "Password123!",
      grade: "Class 10",
      join_code: newCodeA,
    });

    assert(student1.teacher_id === (teacherA.id as string), "Student 1 teacher_id is set to Teacher A's ID");
    assert(student1.linked_at !== null && student1.linked_at !== undefined, "Student 1 linked_at timestamp is populated");
    assert(warning1 === undefined, "Student signup with valid code produces no warning");

    // Verify getMe returns linked teacher details
    const meStudent1 = await getMe(student1.id as string);
    assert(
      (meStudent1.linkedTeacher as any)?.id === teacherA.id &&
      (meStudent1.linkedTeacher as any)?.institution === "Delhi Public School",
      "getMe for Student 1 populates linkedTeacher metadata correctly"
    );

    // ─── Test 4: Student Signup with Invalid Join Code ───────────────
    console.log("\n▶ [4] Testing Student Signup with Invalid Join Code...");
    const { user: student2, warning: warning2 } = await signupStudent({
      name: "Student Two",
      email: student2Email,
      password: "Password123!",
      grade: "Class 9",
      join_code: "NONEXISTENT",
    });

    assert(student2.id !== undefined, "Student 2 account creation succeeds despite invalid join code");
    assert(student2.teacher_id === null, "Student 2 teacher_id stays null");
    assert(student2.linked_at === null, "Student 2 linked_at stays null");
    assert(
      warning2 === "Invalid class code, account created without a linked teacher",
      "Student 2 receives specific warning for invalid code"
    );

    // ─── Test 5: Student Linking via /api/student/link-teacher ────────
    console.log("\n▶ [5] Testing Student Linking to Teacher via link-teacher endpoint...");
    const linkResult = await linkTeacherByCode(student2.id as string, codeB);
    assert(linkResult.success === true, "linkTeacherByCode succeeds with Teacher B's code");
    assert(linkResult.teacher.id === (teacherB.id as string), "linkTeacherByCode returns Teacher B's ID");

    const updatedStudent2 = await User.findById(student2.id as string);
    assert(
      updatedStudent2?.teacher_id?.toString() === (teacherB.id as string),
      "Student 2 database record now has teacher_id = Teacher B"
    );

    // Test invalid link attempt
    let threwInvalidCode = false;
    try {
      await linkTeacherByCode(student2.id as string, "BAD999");
    } catch (err) {
      if (err instanceof AppError && err.statusCode === 404 && err.code === "INVALID_JOIN_CODE") {
        threwInvalidCode = true;
      }
    }
    assert(threwInvalidCode, "Linking with non-existent code returns 404 INVALID_JOIN_CODE");

    // ─── Test 6: Class Switch (Re-linking) ───────────────────────────
    console.log("\n▶ [6] Testing Class Switch (Re-linking Student 1 to Teacher B)...");
    const reLinkResult = await linkTeacherByCode(student1.id as string, codeB);
    assert(reLinkResult.teacher.id === (teacherB.id as string), "Student 1 re-linked successfully to Teacher B");
    const student1AfterSwitch = await User.findById(student1.id as string);
    assert(
      student1AfterSwitch?.teacher_id?.toString() === (teacherB.id as string),
      "Student 1 database record teacher_id overwritten with Teacher B"
    );

    // ─── Test 7: Student Unlink ──────────────────────────────────────
    console.log("\n▶ [7] Testing Student Self-Unlink...");
    const unlinkRes = await unlinkTeacher(student1.id as string);
    assert(unlinkRes.success === true, "unlinkTeacher returns success");
    const student1Unlinked = await User.findById(student1.id as string);
    assert(student1Unlinked?.teacher_id === null, "Student 1 teacher_id is now null");
    assert(student1Unlinked?.linked_at === null, "Student 1 linked_at is now null");

    // ─── Test 8: Teacher Unlink & Permissions ────────────────────────
    console.log("\n▶ [8] Testing Teacher Unlinking a Student & Access Control...");
    const { user: student3 } = await signupStudent({
      name: "Student Three",
      email: student3Email,
      password: "Password123!",
      join_code: newCodeA,
    });

    let teacherBUnauthorized = false;
    try {
      // Teacher B tries to unlink Student 3 (who is linked to Teacher A)
      await unlinkStudentByTeacher(teacherB.id as string, student3.id as string);
    } catch (err) {
      if (err instanceof AppError && err.statusCode === 403) {
        teacherBUnauthorized = true;
      }
    }
    assert(teacherBUnauthorized, "Teacher B gets 403 Forbidden when trying to unlink Student 3 (linked to Teacher A)");

    // Teacher A unlinks Student 3
    await unlinkStudentByTeacher(teacherA.id as string, student3.id as string);
    const student3AfterUnlink = await User.findById(student3.id as string);
    assert(student3AfterUnlink?.teacher_id === null, "Teacher A successfully unlinked Student 3");

    // ─── Test 9: Isolation Audit — Roster, Analytics & CSV Export ───
    console.log("\n▶ [9] Testing Strict Teacher Isolation (Roster, Analytics, Export)...");
    // Link Student 4 to Teacher A
    await signupStudent({
      name: "Student 4 (Teacher A)",
      email: student4Email,
      password: "Password123!",
      join_code: newCodeA,
    });

    // Link Student 5 to Teacher B
    await signupStudent({
      name: "Student 5 (Teacher B)",
      email: student5Email,
      password: "Password123!",
      join_code: codeB,
    });

    // Student 6 is self-study (no teacher)
    await signupStudent({
      name: "Student 6 (Self Study)",
      email: student6Email,
      password: "Password123!",
    });

    // Teacher A Roster check
    const rosterA = await getStudentsRoster(teacherA.id as string);
    assert(rosterA.length === 1, "Teacher A roster has exactly 1 linked student");
    assert(rosterA[0]?.email === student4Email, "Teacher A roster contains Student 4");
    assert(!rosterA.some((s) => s.email === student5Email), "Teacher A roster NEVER contains Student 5 (linked to Teacher B)");
    assert(!rosterA.some((s) => s.email === student6Email), "Teacher A roster NEVER contains Student 6 (self-study)");

    // Teacher B Roster check
    const rosterB = await getStudentsRoster(teacherB.id as string);
    assert(rosterB.some((s) => s.email === student5Email), "Teacher B roster contains Student 5");
    assert(!rosterB.some((s) => s.email === student4Email), "Teacher B roster NEVER contains Student 4");
    assert(!rosterB.some((s) => s.email === student6Email), "Teacher B roster NEVER contains Student 6 (self-study)");

    // Analytics check
    const analyticsA = await getTeacherAnalytics(teacherA.id as string);
    assert(analyticsA.stats.totalStudents === 1, "Teacher A analytics totalStudents strictly equals 1");

    // CSV Export check
    const csvA = await exportStudentsCSV(teacherA.id as string);
    assert(csvA.includes(student4Email), "Teacher A CSV export contains Student 4 email");
    assert(!csvA.includes(student5Email), "Teacher A CSV export NEVER contains Student 5");
    assert(!csvA.includes(student6Email), "Teacher A CSV export NEVER contains Student 6");

    // ─── Test 10: Teacher Code Regeneration Does Not Affect Linked Students ─
    console.log("\n▶ [10] Testing Code Regeneration Does Not Affect Linked Students...");
    const student5BeforeRegen = await User.findOne({ email: student5Email });
    assert(student5BeforeRegen?.teacher_id?.toString() === (teacherB.id as string), "Student 5 is linked to Teacher B");

    await regenerateTeacherJoinCode(teacherB.id as string);

    const student5AfterRegen = await User.findOne({ email: student5Email });
    assert(
      student5AfterRegen?.teacher_id?.toString() === (teacherB.id as string),
      "Student 5 remains safely linked to Teacher B after Teacher B regenerated code"
    );

  } finally {
    // Clean up test documents
    console.log("\n🧹 Cleaning up test accounts...");
    await User.deleteMany({
      email: {
        $in: [
          teacherAEmail,
          teacherBEmail,
          student1Email,
          student2Email,
          student3Email,
          student4Email,
          student5Email,
          student6Email,
        ],
      },
    });
    await mongoose.connection.close();
  }

  console.log(`\n========================================`);
  console.log(`Results: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTests().catch((err) => {
  console.error("Test execution error:", err);
  process.exit(1);
});

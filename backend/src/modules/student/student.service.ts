import User from "../../models/User.js";
import { AppError } from "../auth/auth.service.js";
import { normalizeJoinCode } from "../../utils/joinCode.js";

/**
 * Links a student to a teacher using the teacher's unique join code.
 * If the student is already linked to another teacher, overwrites the link (class switch).
 */
export async function linkTeacherByCode(studentId: string, joinCode: string) {
  const code = normalizeJoinCode(joinCode);

  // Look up teacher strictly by role: "teacher" and join_code
  const teacher = await User.findOne({ role: "teacher", join_code: code });
  if (!teacher) {
    throw new AppError(404, "Invalid class code", "INVALID_JOIN_CODE");
  }

  const student = await User.findOne({ _id: studentId, role: "student" });
  if (!student) {
    throw new AppError(404, "Student account not found", "STUDENT_NOT_FOUND");
  }

  student.teacher_id = teacher._id;
  student.linked_at = new Date();
  await student.save();

  return {
    success: true,
    teacher: {
      id: teacher._id.toString(),
      name: teacher.name,
      institution: teacher.teacherProfile?.institution || "",
      designation: teacher.teacherProfile?.designation || "",
    },
    linked_at: student.linked_at.toISOString(),
  };
}

/**
 * Unlinks a student from their current teacher.
 * Idempotent: no-op if already unlinked.
 */
export async function unlinkTeacher(studentId: string) {
  const student = await User.findOne({ _id: studentId, role: "student" });
  if (!student) {
    throw new AppError(404, "Student account not found", "STUDENT_NOT_FOUND");
  }

  student.teacher_id = null;
  student.linked_at = null;
  await student.save();

  return {
    success: true,
  };
}

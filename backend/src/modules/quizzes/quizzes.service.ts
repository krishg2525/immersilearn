import { Types } from "mongoose";
import Quiz, { IQuiz } from "../../models/Quiz.js";
import { Attempt } from "../../models/Attempt.js";
import { AppError } from "../auth/auth.service.js";
import { CreateQuizInput, UpdateQuizInput, SubmitQuizInput } from "./quizzes.validators.js";

export async function createTeacherQuiz(
  teacherId: string,
  data: CreateQuizInput
): Promise<IQuiz> {
  // Format question IDs if not supplied
  const formattedQuestions = data.questions.map((q, idx) => ({
    id: q.id || `q-${Date.now()}-${idx + 1}`,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation || "",
    spatialHotspotId: q.spatialHotspotId,
  }));

  const quiz = await Quiz.create({
    teacherId: new Types.ObjectId(teacherId),
    title: data.title,
    description: data.description || "",
    subject: data.subject || "Science",
    courseId: data.courseId,
    modelId: data.modelId,
    modelName: data.modelName,
    passingScore: data.passingScore ?? 60,
    timeLimitMinutes: data.timeLimitMinutes ?? 15,
    isPublished: data.isPublished !== undefined ? data.isPublished : true,
    questions: formattedQuestions,
  });

  return quiz;
}

export async function getTeacherQuizzes(teacherId: string): Promise<IQuiz[]> {
  return Quiz.find({ teacherId: new Types.ObjectId(teacherId) }).sort({ createdAt: -1 });
}

export async function getQuizById(quizId: string, userId?: string, isTeacher: boolean = false) {
  if (!Types.ObjectId.isValid(quizId)) {
    throw new AppError(400, "Invalid quiz ID", "INVALID_ID");
  }

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new AppError(404, "Quiz not found", "NOT_FOUND");
  }

  // If the requester is the owner teacher, return full details with answer keys
  const isOwner = isTeacher && userId && quiz.teacherId.toString() === userId;
  if (isOwner) {
    return { quiz };
  }

  // Otherwise, sanitize questions for students taking the test
  const sanitizedQuestions = quiz.questions.map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options,
    explanation: "", // hidden until submission
    spatialHotspotId: q.spatialHotspotId,
  }));

  return {
    quiz: {
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      subject: quiz.subject,
      courseId: quiz.courseId,
      modelId: quiz.modelId,
      modelName: quiz.modelName,
      passingScore: quiz.passingScore,
      timeLimitMinutes: quiz.timeLimitMinutes,
      totalQuestions: quiz.questions.length,
      questions: sanitizedQuestions,
      createdAt: quiz.createdAt,
    },
  };
}

export async function updateTeacherQuiz(
  teacherId: string,
  quizId: string,
  data: UpdateQuizInput
): Promise<IQuiz> {
  if (!Types.ObjectId.isValid(quizId)) {
    throw new AppError(400, "Invalid quiz ID", "INVALID_ID");
  }

  const quiz = await Quiz.findOne({
    _id: new Types.ObjectId(quizId),
    teacherId: new Types.ObjectId(teacherId),
  });

  if (!quiz) {
    throw new AppError(404, "Quiz not found or unauthorized", "NOT_FOUND");
  }

  if (data.title !== undefined) quiz.title = data.title;
  if (data.description !== undefined) quiz.description = data.description;
  if (data.subject !== undefined) quiz.subject = data.subject;
  if (data.courseId !== undefined) quiz.courseId = data.courseId;
  if (data.modelId !== undefined) quiz.modelId = data.modelId;
  if (data.modelName !== undefined) quiz.modelName = data.modelName;
  if (data.passingScore !== undefined) quiz.passingScore = data.passingScore;
  if (data.timeLimitMinutes !== undefined) quiz.timeLimitMinutes = data.timeLimitMinutes;
  if (data.isPublished !== undefined) quiz.isPublished = data.isPublished;
  if (data.questions !== undefined) {
    quiz.questions = data.questions.map((q, idx) => ({
      id: q.id || `q-${Date.now()}-${idx + 1}`,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation || "",
      spatialHotspotId: q.spatialHotspotId,
    }));
  }

  await quiz.save();
  return quiz;
}

export async function deleteTeacherQuiz(teacherId: string, quizId: string): Promise<void> {
  if (!Types.ObjectId.isValid(quizId)) {
    throw new AppError(400, "Invalid quiz ID", "INVALID_ID");
  }

  const result = await Quiz.deleteOne({
    _id: new Types.ObjectId(quizId),
    teacherId: new Types.ObjectId(teacherId),
  });

  if (result.deletedCount === 0) {
    throw new AppError(404, "Quiz not found or unauthorized", "NOT_FOUND");
  }
}

export async function gradeTeacherQuizAttempt(
  userId: string,
  quizId: string,
  submission: SubmitQuizInput
) {
  if (!Types.ObjectId.isValid(quizId)) {
    throw new AppError(400, "Invalid quiz ID", "INVALID_ID");
  }

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new AppError(404, "Quiz not found", "NOT_FOUND");
  }

  const questionMap = new Map(quiz.questions.map((q) => [String(q.id), q]));
  let score = 0;

  const gradedAnswers = submission.answers.map((ans) => {
    const q = questionMap.get(String(ans.questionId));
    const isCorrect = q ? q.correctAnswer === ans.selectedOption : false;
    if (isCorrect) score += 1;
    return {
      questionId: String(ans.questionId),
      selectedOption: ans.selectedOption,
      correctAnswer: q ? q.correctAnswer : undefined,
      explanation: q?.explanation || "",
      isCorrect,
    };
  });

  const total = quiz.questions.length;
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= quiz.passingScore;

  const attempt = await Attempt.create({
    userId: new Types.ObjectId(userId),
    quizId: quiz._id.toString(),
    lessonId: quiz.modelId || undefined,
    score,
    total,
    percentage,
    passed,
    durationSeconds: submission.durationSeconds || 0,
    answers: gradedAnswers,
    completedAt: new Date(),
  });

  return {
    attemptId: attempt._id,
    score,
    total,
    percentage,
    passed,
    passingScore: quiz.passingScore,
    answers: gradedAnswers,
  };
}

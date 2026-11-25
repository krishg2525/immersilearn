import mongoose, { Document, Schema, Types } from "mongoose";

export interface IQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-based index
  explanation?: string;
  spatialHotspotId?: string;
}

export interface IQuiz extends Document {
  teacherId: Types.ObjectId;
  title: string;
  description?: string;
  subject?: string;
  courseId?: string;
  modelId?: string;
  modelName?: string;
  passingScore: number;
  timeLimitMinutes: number;
  isPublished: boolean;
  questions: IQuizQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

const quizQuestionSchema = new Schema<IQuizQuestion>(
  {
    id: { type: String, required: true },
    question: { type: String, required: true, trim: true },
    options: {
      type: [String],
      required: true,
      validate: [(val: string[]) => val.length >= 2, "At least 2 options are required"],
    },
    correctAnswer: { type: Number, required: true, min: 0 },
    explanation: { type: String, default: "" },
    spatialHotspotId: { type: String },
  },
  { _id: false }
);

const quizSchema = new Schema<IQuiz>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    subject: {
      type: String,
      default: "Science",
    },
    courseId: {
      type: String,
    },
    modelId: {
      type: String,
    },
    modelName: {
      type: String,
    },
    passingScore: {
      type: Number,
      default: 60,
      min: 0,
      max: 100,
    },
    timeLimitMinutes: {
      type: Number,
      default: 15,
      min: 1,
      max: 180,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    questions: {
      type: [quizQuestionSchema],
      required: true,
      validate: [(val: IQuizQuestion[]) => val.length >= 1, "At least 1 question is required"],
    },
  },
  { timestamps: true }
);

export const Quiz = mongoose.model<IQuiz>("Quiz", quizSchema);
export default Quiz;


import mongoose, { Document, Schema, Types } from "mongoose";

export interface IAttemptAnswer {
  questionId: string | number;
  selectedOption: number;
  isCorrect?: boolean;
}

export interface IAttempt extends Document {
  userId: Types.ObjectId;
  kind: "quiz" | "pretest" | "posttest";
  quizId: string;
  lessonId?: string;
  answers: IAttemptAnswer[];
  score: number;
  total: number;
  percentage: number;
  durationSeconds: number;
  createdAt: Date;
}

const attemptAnswerSchema = new Schema<IAttemptAnswer>(
  {
    questionId: { type: Schema.Types.Mixed, required: true },
    selectedOption: { type: Number, required: true },
    isCorrect: { type: Boolean },
  },
  { _id: false }
);

const attemptSchema = new Schema<IAttempt>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    kind: {
      type: String,
      enum: ["quiz", "pretest", "posttest"],
      default: "quiz",
      required: true,
    },
    quizId: {
      type: String,
      required: true,
      index: true,
    },
    lessonId: {
      type: String,
      index: true,
    },
    answers: {
      type: [attemptAnswerSchema],
      default: [],
    },
    score: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    percentage: {
      type: Number,
      required: true,
    },
    durationSeconds: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

attemptSchema.index({ userId: 1, quizId: 1, createdAt: -1 });

export const Attempt = mongoose.model<IAttempt>("Attempt", attemptSchema);

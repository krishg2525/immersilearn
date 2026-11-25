import mongoose, { Document, Schema, Types } from "mongoose";

export interface IQuizScoreEntry {
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

export interface IProgress extends Document {
  userId: Types.ObjectId;
  enrolledCourses: string[];
  completedCourses: string[];
  completedLessons: string[];
  currentLessons: Map<string, string>; // courseId -> lessonId
  quizScores: Map<string, IQuizScoreEntry>; // quizId -> score object
  learningTime: number; // total minutes
  lastAccessed: Map<string, string>; // courseId -> ISO date string
  streakCount: number;
  lastActiveDate: string; // YYYY-MM-DD
  badges: string[];
  createdAt: Date;
  updatedAt: Date;
  toFrontendJSON(): Record<string, unknown>;
}

const quizScoreSchema = new Schema<IQuizScoreEntry>(
  {
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    percentage: { type: Number, required: true },
    completedAt: { type: String, required: true },
  },
  { _id: false }
);

const progressSchema = new Schema<IProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    enrolledCourses: {
      type: [String],
      default: ["human-body"],
    },
    completedCourses: {
      type: [String],
      default: [],
    },
    completedLessons: {
      type: [String],
      default: [],
    },
    currentLessons: {
      type: Map,
      of: String,
      default: () => new Map([["human-body", "hb-1"]]),
    },
    quizScores: {
      type: Map,
      of: quizScoreSchema,
      default: () => new Map(),
    },
    learningTime: {
      type: Number,
      default: 0,
    },
    lastAccessed: {
      type: Map,
      of: String,
      default: () => new Map(),
    },
    streakCount: {
      type: Number,
      default: 1,
    },
    lastActiveDate: {
      type: String,
      default: () => new Date().toISOString().split("T")[0],
    },
    badges: {
      type: [String],
      default: ["First Step"],
    },
  },
  {
    timestamps: true,
  }
);

progressSchema.methods.toFrontendJSON = function (this: IProgress) {
  const currentLessonsObj: Record<string, string> = {};
  if (this.currentLessons) {
    this.currentLessons.forEach((val, key) => {
      currentLessonsObj[key] = val;
    });
  }

  const quizScoresObj: Record<string, IQuizScoreEntry> = {};
  if (this.quizScores) {
    this.quizScores.forEach((val, key) => {
      quizScoresObj[key] = val;
    });
  }

  const lastAccessedObj: Record<string, string> = {};
  if (this.lastAccessed) {
    this.lastAccessed.forEach((val, key) => {
      lastAccessedObj[key] = val;
    });
  }

  return {
    enrolledCourses: this.enrolledCourses || [],
    completedCourses: this.completedCourses || [],
    completedLessons: this.completedLessons || [],
    currentLessons: currentLessonsObj,
    quizScores: quizScoresObj,
    learningTime: this.learningTime || 0,
    lastAccessed: lastAccessedObj,
    streakCount: this.streakCount || 1,
    badges: this.badges || [],
  };
};

export const Progress = mongoose.model<IProgress>("Progress", progressSchema);

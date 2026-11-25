import mongoose, { Document, Schema, Types } from "mongoose";

export interface IAssignmentSubmission {
  studentId: Types.ObjectId;
  status: "pending" | "submitted" | "graded";
  submittedAt?: Date;
  score?: number;
  maxScore?: number;
  feedback?: string;
}

export interface IAssignmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface IAssignment extends Document {
  teacherId: Types.ObjectId;
  batchId?: Types.ObjectId;
  title: string;
  subject?: string;
  modelId?: string;
  modelName?: string;
  lessonId?: string;
  instructions?: string;
  dueDate: Date;
  status: "active" | "completed" | "draft";
  customQuestions?: IAssignmentQuestion[];
  submissions: IAssignmentSubmission[];
  createdAt: Date;
  updatedAt: Date;
}

const assignmentSubmissionSchema = new Schema<IAssignmentSubmission>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "submitted", "graded"],
      default: "pending",
    },
    submittedAt: {
      type: Date,
    },
    score: {
      type: Number,
    },
    maxScore: {
      type: Number,
      default: 100,
    },
    feedback: {
      type: String,
    },
  },
  { _id: false }
);

const assignmentSchema = new Schema<IAssignment>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    batchId: {
      type: Schema.Types.ObjectId,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subject: {
      type: String,
      default: "Biology",
    },
    modelId: {
      type: String,
    },
    modelName: {
      type: String,
    },
    lessonId: {
      type: String,
    },
    instructions: {
      type: String,
      default: "",
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "completed", "draft"],
      default: "active",
    },
    customQuestions: {
      type: [
        new Schema(
          {
            id: { type: String, required: true },
            question: { type: String, required: true },
            options: { type: [String], required: true },
            correctAnswer: { type: Number, required: true },
            explanation: { type: String, default: "" },
          },
          { _id: false }
        ),
      ],
      default: [],
    },
    submissions: {
      type: [assignmentSubmissionSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const Assignment = mongoose.model<IAssignment>(
  "Assignment",
  assignmentSchema
);

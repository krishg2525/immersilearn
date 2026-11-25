import mongoose, { Document, Schema, Types } from "mongoose";

export interface ISurvey extends Document {
  userId: Types.ObjectId;
  participantId?: string;
  studyGroup?: string;
  type: "sus" | "feedback";
  lessonId?: string;
  answers: number[]; // 1-5 Likert scale for SUS
  calculatedScore?: number; // 0-100 SUS score
  comments?: string;
  createdAt: Date;
}

const surveySchema = new Schema<ISurvey>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    participantId: {
      type: String,
      index: true,
    },
    studyGroup: {
      type: String,
      enum: ["control", "experimental", "none"],
      default: "none",
    },
    type: {
      type: String,
      enum: ["sus", "feedback"],
      default: "sus",
    },
    lessonId: {
      type: String,
    },
    answers: {
      type: [Number],
      required: true,
    },
    calculatedScore: {
      type: Number,
    },
    comments: {
      type: String,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const Survey = mongoose.model<ISurvey>("Survey", surveySchema);

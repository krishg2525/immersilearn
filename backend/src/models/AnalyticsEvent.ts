import mongoose, { Document, Schema, Types } from "mongoose";

export interface IAnalyticsEvent extends Document {
  userId: Types.ObjectId;
  participantId?: string;
  studyGroup?: string;
  sessionId?: string;
  type: string;
  lessonId?: string;
  courseId?: string;
  payload?: Record<string, unknown>;
  timestamp: Date;
}

const analyticsEventSchema = new Schema<IAnalyticsEvent>(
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
    sessionId: {
      type: String,
    },
    type: {
      type: String,
      required: true,
      index: true,
    },
    lessonId: {
      type: String,
      index: true,
    },
    courseId: {
      type: String,
    },
    payload: {
      type: Schema.Types.Mixed,
      default: {},
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: false,
  }
);

analyticsEventSchema.index({ userId: 1, type: 1, timestamp: -1 });

export const AnalyticsEvent = mongoose.model<IAnalyticsEvent>(
  "AnalyticsEvent",
  analyticsEventSchema
);

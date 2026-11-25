import mongoose, { Document, Schema, Types } from "mongoose";

export interface INote extends Document {
  userId: Types.ObjectId;
  lessonId: string;
  courseId?: string;
  text: string;
  bookmarked: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    lessonId: {
      type: String,
      required: true,
      index: true,
    },
    courseId: {
      type: String,
    },
    text: {
      type: String,
      default: "",
    },
    bookmarked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

noteSchema.index({ userId: 1, lessonId: 1 }, { unique: true });

export const Note = mongoose.model<INote>("Note", noteSchema);

import { Note } from "../../models/Note.js";

export async function getNote(userId: string, lessonId: string) {
  const note = await Note.findOne({ userId, lessonId });
  if (!note) {
    return {
      lessonId,
      text: "",
      bookmarked: false,
    };
  }
  return {
    lessonId: note.lessonId,
    courseId: note.courseId,
    text: note.text,
    bookmarked: note.bookmarked,
    updatedAt: note.updatedAt,
  };
}

export async function upsertNote(
  userId: string,
  lessonId: string,
  data: { text: string; bookmarked?: boolean; courseId?: string }
) {
  const note = await Note.findOneAndUpdate(
    { userId, lessonId },
    {
      $set: {
        text: data.text,
        ...(data.bookmarked !== undefined && { bookmarked: data.bookmarked }),
        ...(data.courseId && { courseId: data.courseId }),
      },
    },
    { new: true, upsert: true }
  );

  return {
    lessonId: note.lessonId,
    courseId: note.courseId,
    text: note.text,
    bookmarked: note.bookmarked,
    updatedAt: note.updatedAt,
  };
}

export async function listNotes(userId: string, bookmarkedOnly = false) {
  const query: Record<string, unknown> = { userId };
  if (bookmarkedOnly) {
    query.bookmarked = true;
  }
  return Note.find(query).sort({ updatedAt: -1 });
}

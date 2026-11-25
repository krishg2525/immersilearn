import { AnalyticsEvent } from "../../models/AnalyticsEvent.js";

export async function recordBatch(
  userId: string,
  user: { participant_id?: string; study_group?: string },
  events: Array<{
    sessionId?: string;
    type: string;
    lessonId?: string;
    courseId?: string;
    payload?: Record<string, unknown>;
    ts?: string | number | Date;
  }>
) {
  const docs = events.map((ev) => ({
    userId,
    participantId: user.participant_id,
    studyGroup: user.study_group || "none",
    sessionId: ev.sessionId,
    type: ev.type,
    lessonId: ev.lessonId,
    courseId: ev.courseId,
    payload: ev.payload || {},
    timestamp: ev.ts ? new Date(ev.ts) : new Date(),
  }));

  await AnalyticsEvent.insertMany(docs);
  return { recorded: docs.length };
}

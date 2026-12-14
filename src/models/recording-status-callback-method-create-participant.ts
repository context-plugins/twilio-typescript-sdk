import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use when we call `recording_status_callback`. Can be: `GET` or `POST`
 * and defaults to `POST`.
 */
export const RecordingStatusCallbackMethodCreateParticipant = {
  Get: "GET",
  Post: "POST",
} as const;
export type RecordingStatusCallbackMethodCreateParticipant =
  | (typeof RecordingStatusCallbackMethodCreateParticipant)[keyof typeof RecordingStatusCallbackMethodCreateParticipant]
  | (string & {});

export const recordingStatusCallbackMethodCreateParticipantSchema: EnumSchema<RecordingStatusCallbackMethodCreateParticipant> =
  s.enumOf<RecordingStatusCallbackMethodCreateParticipant>(RecordingStatusCallbackMethodCreateParticipant);

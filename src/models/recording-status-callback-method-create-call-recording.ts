import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `recording_status_callback`. Can be: `GET` or `POST` and
 * the default is `POST`.
 */
export const RecordingStatusCallbackMethodCreateCallRecording = {
  Get: "GET",
  Post: "POST",
} as const;
export type RecordingStatusCallbackMethodCreateCallRecording =
  | (typeof RecordingStatusCallbackMethodCreateCallRecording)[keyof typeof RecordingStatusCallbackMethodCreateCallRecording]
  | (string & {});

export const recordingStatusCallbackMethodCreateCallRecordingSchema: EnumSchema<RecordingStatusCallbackMethodCreateCallRecording> =
  s.enumOf<RecordingStatusCallbackMethodCreateCallRecording>(
    RecordingStatusCallbackMethodCreateCallRecording,
  );

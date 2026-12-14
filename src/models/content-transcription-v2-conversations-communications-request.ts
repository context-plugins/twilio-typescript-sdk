import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transcriptionContentTranscriptionSchema,
  type TranscriptionContentTranscription,
} from "./transcription-content-transcription.js";

export type ContentTranscriptionV2ConversationsCommunicationsRequest = {
  /** @default "TRANSCRIPTION" */
  type?: "TRANSCRIPTION";
  text: string;
  transcription?: TranscriptionContentTranscription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentTranscriptionV2ConversationsCommunicationsRequestSchema: Schema<ContentTranscriptionV2ConversationsCommunicationsRequest> =
  s.object<ContentTranscriptionV2ConversationsCommunicationsRequest>(
    {
      type: s.defaulted(s.literal("TRANSCRIPTION"), "TRANSCRIPTION"),
      text: s.string(),
      transcription: s.optional(s.lazy(() => transcriptionContentTranscriptionSchema)),
    },
    { additionalProperties: s.json() },
  );

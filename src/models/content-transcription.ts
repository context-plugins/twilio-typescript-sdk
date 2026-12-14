import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transcriptionInternalSchema, transcriptionSchema, type Transcription } from "./transcription.js";

export type ContentTranscription = {
  /** Content type discriminator. @default "TRANSCRIPTION" */
  type?: "TRANSCRIPTION";
  /** Transcribed text. */
  text: string;
  /** Transcription metadata. */
  transcription?: Transcription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contentTranscriptionProperties: s.Shape<ContentTranscription> = {
  type: s.defaulted(s.literal("TRANSCRIPTION"), "TRANSCRIPTION"),
  text: s.string(),
  transcription: s.optional(s.lazy(() => transcriptionInternalSchema)),
};

export const contentTranscriptionInternalSchema: Schema<ContentTranscription> =
  s.object<ContentTranscription>(contentTranscriptionProperties, { additionalProperties: s.json() });

export const contentTranscriptionSchema: Schema<ContentTranscription> = s.lazySchema(() =>
  s.object<ContentTranscription>(
    {
      ...contentTranscriptionProperties,
      transcription: s.optional(s.lazy(() => transcriptionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TranscriptionContentTranscription = {
  channel?: number;
  confidence?: number;
  engine?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transcriptionContentTranscriptionSchema: Schema<TranscriptionContentTranscription> =
  s.object<TranscriptionContentTranscription>(
    {
      channel: s.optional(s.int()),
      confidence: s.optional(s.float64()),
      engine: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

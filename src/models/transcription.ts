import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wordSchema, type Word } from "./word.js";

/** Transcription metadata. */
export type Transcription = {
  /** Audio channel identifier (0 for inbound, 1 for outbound). */
  channel?: number;
  /** Overall confidence score for the transcription (0.0-1.0). */
  confidence?: number;
  /** Transcription engine used. */
  engine?: string;
  /** Word-level transcription data with timing information. */
  words?: Word[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const transcriptionProperties: s.Shape<Transcription> = {
  channel: s.optional(s.int()),
  confidence: s.optional(s.float64()),
  engine: s.optional(s.string()),
  words: s.optional(s.array(s.lazy(() => wordSchema))),
};

export const transcriptionInternalSchema: Schema<Transcription> = s.object<Transcription>(
  transcriptionProperties,
  { additionalProperties: s.json() },
);

export const transcriptionSchema: Schema<Transcription> = s.lazySchema(() =>
  s.object<Transcription>(
    {
      ...transcriptionProperties,
      confidence: s.optional(s.float64().check(s.gte(0), s.lte(1))),
    },
    { additionalProperties: s.json() },
  ),
);

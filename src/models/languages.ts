import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Languages = {
  ttsProvider?: string;
  voice?: string;
  transcriptionProvider?: string;
  speechModel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const languagesSchema: Schema<Languages> = s.object<Languages>(
  {
    ttsProvider: s.optional(s.string()),
    voice: s.optional(s.string()),
    transcriptionProvider: s.optional(s.string()),
    speechModel: s.optional(s.string()),
    _keysMap: {
      ttsProvider: "tts_provider",
      transcriptionProvider: "transcription_provider",
      speechModel: "speech_model",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LanguageChangedEvent = {
  ttsLanguageCode?: string;
  transcriptionLanguageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const languageChangedEventSchema: Schema<LanguageChangedEvent> = s.object<LanguageChangedEvent>(
  {
    ttsLanguageCode: s.optional(s.string()),
    transcriptionLanguageCode: s.optional(s.string()),
    _keysMap: {
      ttsLanguageCode: "tts_language_code",
      transcriptionLanguageCode: "transcription_language_code",
    },
  },
  { additionalProperties: s.json() },
);

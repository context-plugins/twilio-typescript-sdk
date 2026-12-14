import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LastTokenReceivedEvent = {
  /** Total number of tokens received. */
  totalTokens?: number;
  /** Total number of words received. */
  totalWords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastTokenReceivedEventSchema: Schema<LastTokenReceivedEvent> = s.object<LastTokenReceivedEvent>(
  {
    totalTokens: s.optional(s.int()),
    totalWords: s.optional(s.int()),
    _keysMap: {
      totalTokens: "total_tokens",
      totalWords: "total_words",
    },
  },
  { additionalProperties: s.json() },
);

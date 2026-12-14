import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorEvent = {
  /** Error code. */
  errorCode?: number;
  /** Error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorEventSchema: Schema<ErrorEvent> = s.object<ErrorEvent>(
  {
    errorCode: s.optional(s.int()),
    message: s.optional(s.string()),
    _keysMap: {
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

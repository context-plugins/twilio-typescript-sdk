import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V3IndicatorsTypingJsonResponse = {
  /** Indicates if the typing indicator was sent successfully. */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v3IndicatorsTypingJsonResponseSchema: Schema<V3IndicatorsTypingJsonResponse> =
  s.object<V3IndicatorsTypingJsonResponse>(
    {
      success: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

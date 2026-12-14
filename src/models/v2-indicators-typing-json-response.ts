import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2IndicatorsTypingJsonResponse = {
  /** Indicates if the typing indicator was sent successfully. */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2IndicatorsTypingJsonResponseSchema: Schema<V2IndicatorsTypingJsonResponse> =
  s.object<V2IndicatorsTypingJsonResponse>(
    {
      success: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

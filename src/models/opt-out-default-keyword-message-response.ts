import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultKeywordSchema, type DefaultKeyword } from "./default-keyword.js";

export type OptOutDefaultKeywordMessageResponse = {
  defaultKeywords?: DefaultKeyword[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optOutDefaultKeywordMessageResponseSchema: Schema<OptOutDefaultKeywordMessageResponse> =
  s.object<OptOutDefaultKeywordMessageResponse>(
    {
      defaultKeywords: s.optional(s.array(s.lazy(() => defaultKeywordSchema))),
    },
    { additionalProperties: s.json() },
  );

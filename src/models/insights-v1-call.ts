import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightsV1Call = {
  sid?: string | null;
  url?: string | null;
  links?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insightsV1CallProperties: s.Shape<InsightsV1Call> = {
  sid: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  links: s.optionalNullable(s.record(s.string(), s.unknown())),
};

export const insightsV1CallInternalSchema: Schema<InsightsV1Call> = s.object<InsightsV1Call>(
  insightsV1CallProperties,
  { additionalProperties: s.json() },
);

export const insightsV1CallSchema: Schema<InsightsV1Call> = s.lazySchema(() =>
  s.object<InsightsV1Call>(
    {
      ...insightsV1CallProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

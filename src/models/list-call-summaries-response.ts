import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1CallSummariesInternalSchema,
  insightsV1CallSummariesSchema,
  type InsightsV1CallSummaries,
} from "./insights-v1-call-summaries.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListCallSummariesResponse = {
  callSummaries?: InsightsV1CallSummaries[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCallSummariesResponseProperties: s.Shape<ListCallSummariesResponse> = {
  callSummaries: s.optional(s.array(s.lazy(() => insightsV1CallSummariesInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    callSummaries: "call_summaries",
  },
};

export const listCallSummariesResponseInternalSchema: Schema<ListCallSummariesResponse> =
  s.object<ListCallSummariesResponse>(listCallSummariesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCallSummariesResponseSchema: Schema<ListCallSummariesResponse> = s.lazySchema(() =>
  s.object<ListCallSummariesResponse>(
    {
      ...listCallSummariesResponseProperties,
      callSummaries: s.optional(s.array(s.lazy(() => insightsV1CallSummariesSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

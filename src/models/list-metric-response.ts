import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1CallMetricInternalSchema,
  insightsV1CallMetricSchema,
  type InsightsV1CallMetric,
} from "./insights-v1-call-metric.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListMetricResponse = {
  metrics?: InsightsV1CallMetric[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMetricResponseProperties: s.Shape<ListMetricResponse> = {
  metrics: s.optional(s.array(s.lazy(() => insightsV1CallMetricInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listMetricResponseInternalSchema: Schema<ListMetricResponse> = s.object<ListMetricResponse>(
  listMetricResponseProperties,
  { additionalProperties: s.json() },
);

export const listMetricResponseSchema: Schema<ListMetricResponse> = s.lazySchema(() =>
  s.object<ListMetricResponse>(
    {
      ...listMetricResponseProperties,
      metrics: s.optional(s.array(s.lazy(() => insightsV1CallMetricSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

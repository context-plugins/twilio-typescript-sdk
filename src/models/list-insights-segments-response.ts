import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsSegmentsInternalSchema,
  flexV1InsightsSegmentsSchema,
  type FlexV1InsightsSegments,
} from "./flex-v1-insights-segments.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsSegmentsResponse = {
  segments?: FlexV1InsightsSegments[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsSegmentsResponseProperties: s.Shape<ListInsightsSegmentsResponse> = {
  segments: s.optional(s.array(s.lazy(() => flexV1InsightsSegmentsInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInsightsSegmentsResponseInternalSchema: Schema<ListInsightsSegmentsResponse> =
  s.object<ListInsightsSegmentsResponse>(listInsightsSegmentsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsSegmentsResponseSchema: Schema<ListInsightsSegmentsResponse> = s.lazySchema(() =>
  s.object<ListInsightsSegmentsResponse>(
    {
      ...listInsightsSegmentsResponseProperties,
      segments: s.optional(s.array(s.lazy(() => flexV1InsightsSegmentsSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

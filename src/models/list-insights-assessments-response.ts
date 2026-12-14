import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsAssessmentsInternalSchema,
  flexV1InsightsAssessmentsSchema,
  type FlexV1InsightsAssessments,
} from "./flex-v1-insights-assessments.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsAssessmentsResponse = {
  assessments?: FlexV1InsightsAssessments[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsAssessmentsResponseProperties: s.Shape<ListInsightsAssessmentsResponse> = {
  assessments: s.optional(s.array(s.lazy(() => flexV1InsightsAssessmentsInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInsightsAssessmentsResponseInternalSchema: Schema<ListInsightsAssessmentsResponse> =
  s.object<ListInsightsAssessmentsResponse>(listInsightsAssessmentsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsAssessmentsResponseSchema: Schema<ListInsightsAssessmentsResponse> = s.lazySchema(
  () =>
    s.object<ListInsightsAssessmentsResponse>(
      {
        ...listInsightsAssessmentsResponseProperties,
        assessments: s.optional(s.array(s.lazy(() => flexV1InsightsAssessmentsSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

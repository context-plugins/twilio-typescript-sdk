import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsAssessmentsCommentInternalSchema,
  flexV1InsightsAssessmentsCommentSchema,
  type FlexV1InsightsAssessmentsComment,
} from "./flex-v1-insights-assessments-comment.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsAssessmentsCommentResponse = {
  comments?: FlexV1InsightsAssessmentsComment[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsAssessmentsCommentResponseProperties: s.Shape<ListInsightsAssessmentsCommentResponse> = {
  comments: s.optional(s.array(s.lazy(() => flexV1InsightsAssessmentsCommentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInsightsAssessmentsCommentResponseInternalSchema: Schema<ListInsightsAssessmentsCommentResponse> =
  s.object<ListInsightsAssessmentsCommentResponse>(listInsightsAssessmentsCommentResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsAssessmentsCommentResponseSchema: Schema<ListInsightsAssessmentsCommentResponse> =
  s.lazySchema(() =>
    s.object<ListInsightsAssessmentsCommentResponse>(
      {
        ...listInsightsAssessmentsCommentResponseProperties,
        comments: s.optional(s.array(s.lazy(() => flexV1InsightsAssessmentsCommentSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

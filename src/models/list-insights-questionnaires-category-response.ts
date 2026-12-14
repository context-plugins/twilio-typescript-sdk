import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsQuestionnairesCategoryInternalSchema,
  flexV1InsightsQuestionnairesCategorySchema,
  type FlexV1InsightsQuestionnairesCategory,
} from "./flex-v1-insights-questionnaires-category.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsQuestionnairesCategoryResponse = {
  categories?: FlexV1InsightsQuestionnairesCategory[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsQuestionnairesCategoryResponseProperties: s.Shape<ListInsightsQuestionnairesCategoryResponse> =
  {
    categories: s.optional(s.array(s.lazy(() => flexV1InsightsQuestionnairesCategoryInternalSchema))),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listInsightsQuestionnairesCategoryResponseInternalSchema: Schema<ListInsightsQuestionnairesCategoryResponse> =
  s.object<ListInsightsQuestionnairesCategoryResponse>(listInsightsQuestionnairesCategoryResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsQuestionnairesCategoryResponseSchema: Schema<ListInsightsQuestionnairesCategoryResponse> =
  s.lazySchema(() =>
    s.object<ListInsightsQuestionnairesCategoryResponse>(
      {
        ...listInsightsQuestionnairesCategoryResponseProperties,
        categories: s.optional(s.array(s.lazy(() => flexV1InsightsQuestionnairesCategorySchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

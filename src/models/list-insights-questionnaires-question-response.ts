import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsQuestionnairesQuestionInternalSchema,
  flexV1InsightsQuestionnairesQuestionSchema,
  type FlexV1InsightsQuestionnairesQuestion,
} from "./flex-v1-insights-questionnaires-question.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsQuestionnairesQuestionResponse = {
  questions?: FlexV1InsightsQuestionnairesQuestion[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsQuestionnairesQuestionResponseProperties: s.Shape<ListInsightsQuestionnairesQuestionResponse> =
  {
    questions: s.optional(s.array(s.lazy(() => flexV1InsightsQuestionnairesQuestionInternalSchema))),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listInsightsQuestionnairesQuestionResponseInternalSchema: Schema<ListInsightsQuestionnairesQuestionResponse> =
  s.object<ListInsightsQuestionnairesQuestionResponse>(listInsightsQuestionnairesQuestionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsQuestionnairesQuestionResponseSchema: Schema<ListInsightsQuestionnairesQuestionResponse> =
  s.lazySchema(() =>
    s.object<ListInsightsQuestionnairesQuestionResponse>(
      {
        ...listInsightsQuestionnairesQuestionResponseProperties,
        questions: s.optional(s.array(s.lazy(() => flexV1InsightsQuestionnairesQuestionSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsQuestionnairesInternalSchema,
  flexV1InsightsQuestionnairesSchema,
  type FlexV1InsightsQuestionnaires,
} from "./flex-v1-insights-questionnaires.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsQuestionnairesResponse = {
  questionnaires?: FlexV1InsightsQuestionnaires[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsQuestionnairesResponseProperties: s.Shape<ListInsightsQuestionnairesResponse> = {
  questionnaires: s.optional(s.array(s.lazy(() => flexV1InsightsQuestionnairesInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInsightsQuestionnairesResponseInternalSchema: Schema<ListInsightsQuestionnairesResponse> =
  s.object<ListInsightsQuestionnairesResponse>(listInsightsQuestionnairesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsQuestionnairesResponseSchema: Schema<ListInsightsQuestionnairesResponse> =
  s.lazySchema(() =>
    s.object<ListInsightsQuestionnairesResponse>(
      {
        ...listInsightsQuestionnairesResponseProperties,
        questionnaires: s.optional(s.array(s.lazy(() => flexV1InsightsQuestionnairesSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

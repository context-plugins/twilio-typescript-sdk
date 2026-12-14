import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsSettingsAnswersets = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Insights resource and owns this resource.
   */
  accountSid?: string | null;
  /** The lis of answer sets */
  answerSets?: unknown;
  /** The list of answer set categories */
  answerSetCategories?: unknown;
  /** The details for not applicable answer set */
  notApplicable?: unknown;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsSettingsAnswersetsProperties: s.Shape<FlexV1InsightsSettingsAnswersets> = {
  accountSid: s.optionalNullable(s.string()),
  answerSets: s.optional(s.unknown()),
  answerSetCategories: s.optional(s.unknown()),
  notApplicable: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    answerSets: "answer_sets",
    answerSetCategories: "answer_set_categories",
    notApplicable: "not_applicable",
  },
};

export const flexV1InsightsSettingsAnswersetsInternalSchema: Schema<FlexV1InsightsSettingsAnswersets> =
  s.object<FlexV1InsightsSettingsAnswersets>(flexV1InsightsSettingsAnswersetsProperties, {
    additionalProperties: s.json(),
  });

export const flexV1InsightsSettingsAnswersetsSchema: Schema<FlexV1InsightsSettingsAnswersets> = s.lazySchema(
  () =>
    s.object<FlexV1InsightsSettingsAnswersets>(
      {
        ...flexV1InsightsSettingsAnswersetsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);

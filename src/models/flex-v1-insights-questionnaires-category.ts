import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsQuestionnairesCategory = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Insights resource and owns this resource.
   */
  accountSid?: string | null;
  /** The SID of the category */
  categorySid?: string | null;
  /** The name of this category. */
  name?: string | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsQuestionnairesCategoryProperties: s.Shape<FlexV1InsightsQuestionnairesCategory> = {
  accountSid: s.optionalNullable(s.string()),
  categorySid: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    categorySid: "category_sid",
  },
};

export const flexV1InsightsQuestionnairesCategoryInternalSchema: Schema<FlexV1InsightsQuestionnairesCategory> =
  s.object<FlexV1InsightsQuestionnairesCategory>(flexV1InsightsQuestionnairesCategoryProperties, {
    additionalProperties: s.json(),
  });

export const flexV1InsightsQuestionnairesCategorySchema: Schema<FlexV1InsightsQuestionnairesCategory> =
  s.lazySchema(() =>
    s.object<FlexV1InsightsQuestionnairesCategory>(
      {
        ...flexV1InsightsQuestionnairesCategoryProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        categorySid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FY[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

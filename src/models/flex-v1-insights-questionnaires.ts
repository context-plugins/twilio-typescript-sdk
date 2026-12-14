import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsQuestionnaires = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Insights resource and owns this resource.
   */
  accountSid?: string | null;
  /** The sid of this questionnaire */
  questionnaireSid?: string | null;
  /** The name of this category. */
  name?: string | null;
  /** The description of this questionnaire */
  description?: string | null;
  /** The flag to enable or disable questionnaire */
  active?: boolean | null;
  /** The list of questions with category for a questionnaire */
  questions?: unknown[] | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsQuestionnairesProperties: s.Shape<FlexV1InsightsQuestionnaires> = {
  accountSid: s.optionalNullable(s.string()),
  questionnaireSid: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  active: s.optionalNullable(s.boolean()),
  questions: s.optionalNullable(s.array(s.unknown())),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    questionnaireSid: "questionnaire_sid",
  },
};

export const flexV1InsightsQuestionnairesInternalSchema: Schema<FlexV1InsightsQuestionnaires> =
  s.object<FlexV1InsightsQuestionnaires>(flexV1InsightsQuestionnairesProperties, {
    additionalProperties: s.json(),
  });

export const flexV1InsightsQuestionnairesSchema: Schema<FlexV1InsightsQuestionnaires> = s.lazySchema(() =>
  s.object<FlexV1InsightsQuestionnaires>(
    {
      ...flexV1InsightsQuestionnairesProperties,
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      questionnaireSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^GM[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

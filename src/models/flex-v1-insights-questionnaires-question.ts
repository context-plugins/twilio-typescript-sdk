import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsQuestionnairesQuestion = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Insights resource and owns this resource.
   */
  accountSid?: string | null;
  /** The SID of the question */
  questionSid?: string | null;
  /** The question. */
  question?: string | null;
  /** The description for the question. */
  description?: string | null;
  /** The Category for the question. */
  category?: unknown;
  /** The answer_set for the question. */
  answerSetId?: string | null;
  /** The flag to enable for disable NA for answer. */
  allowNa?: boolean | null;
  /**
   * Integer value that tells a particular question is used by how many questionnaires
   *
   * @default 0
   */
  usage?: number;
  /** Set of answers for the question */
  answerSet?: unknown;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsQuestionnairesQuestionProperties: s.Shape<FlexV1InsightsQuestionnairesQuestion> = {
  accountSid: s.optionalNullable(s.string()),
  questionSid: s.optionalNullable(s.string()),
  question: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  category: s.optional(s.unknown()),
  answerSetId: s.optionalNullable(s.string()),
  allowNa: s.optionalNullable(s.boolean()),
  usage: s.defaulted(s.int(), 0),
  answerSet: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    questionSid: "question_sid",
    answerSetId: "answer_set_id",
    allowNa: "allow_na",
    answerSet: "answer_set",
  },
};

export const flexV1InsightsQuestionnairesQuestionInternalSchema: Schema<FlexV1InsightsQuestionnairesQuestion> =
  s.object<FlexV1InsightsQuestionnairesQuestion>(flexV1InsightsQuestionnairesQuestionProperties, {
    additionalProperties: s.json(),
  });

export const flexV1InsightsQuestionnairesQuestionSchema: Schema<FlexV1InsightsQuestionnairesQuestion> =
  s.lazySchema(() =>
    s.object<FlexV1InsightsQuestionnairesQuestion>(
      {
        ...flexV1InsightsQuestionnairesQuestionProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        questionSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^GE[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

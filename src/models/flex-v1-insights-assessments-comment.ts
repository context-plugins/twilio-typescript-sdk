import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsAssessmentsComment = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Insights resource and owns this resource.
   */
  accountSid?: string | null;
  /** The SID of the assessment. */
  assessmentSid?: string | null;
  /** The comment added for assessment. */
  comment?: unknown;
  /** The offset */
  offset?: string | null;
  /** The flag indicating if this assessment is part of report */
  report?: boolean | null;
  /** The weightage given to this comment */
  weight?: string | null;
  /** The id of the agent. */
  agentId?: string | null;
  /** The id of the segment. */
  segmentId?: string | null;
  /** The name of the user. */
  userName?: string | null;
  /** The email id of the user. */
  userEmail?: string | null;
  /** The timestamp when the record is inserted */
  timestamp?: string | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsAssessmentsCommentProperties: s.Shape<FlexV1InsightsAssessmentsComment> = {
  accountSid: s.optionalNullable(s.string()),
  assessmentSid: s.optionalNullable(s.string()),
  comment: s.optional(s.unknown()),
  offset: s.optionalNullable(s.string()),
  report: s.optionalNullable(s.boolean()),
  weight: s.optionalNullable(s.string()),
  agentId: s.optionalNullable(s.string()),
  segmentId: s.optionalNullable(s.string()),
  userName: s.optionalNullable(s.string()),
  userEmail: s.optionalNullable(s.string()),
  timestamp: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    assessmentSid: "assessment_sid",
    agentId: "agent_id",
    segmentId: "segment_id",
    userName: "user_name",
    userEmail: "user_email",
  },
};

export const flexV1InsightsAssessmentsCommentInternalSchema: Schema<FlexV1InsightsAssessmentsComment> =
  s.object<FlexV1InsightsAssessmentsComment>(flexV1InsightsAssessmentsCommentProperties, {
    additionalProperties: s.json(),
  });

export const flexV1InsightsAssessmentsCommentSchema: Schema<FlexV1InsightsAssessmentsComment> = s.lazySchema(
  () =>
    s.object<FlexV1InsightsAssessmentsComment>(
      {
        ...flexV1InsightsAssessmentsCommentProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        assessmentSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FM[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);

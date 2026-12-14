import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsSettingsComment = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Insights resource and owns this resource.
   */
  accountSid?: string | null;
  comments?: unknown;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsSettingsCommentProperties: s.Shape<FlexV1InsightsSettingsComment> = {
  accountSid: s.optionalNullable(s.string()),
  comments: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
  },
};

export const flexV1InsightsSettingsCommentInternalSchema: Schema<FlexV1InsightsSettingsComment> =
  s.object<FlexV1InsightsSettingsComment>(flexV1InsightsSettingsCommentProperties, {
    additionalProperties: s.json(),
  });

export const flexV1InsightsSettingsCommentSchema: Schema<FlexV1InsightsSettingsComment> = s.lazySchema(() =>
  s.object<FlexV1InsightsSettingsComment>(
    {
      ...flexV1InsightsSettingsCommentProperties,
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

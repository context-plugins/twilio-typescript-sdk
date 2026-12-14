import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentV1ContentApprovalFetchTwilioContent = {
  /** The unique string that that we created to identify the Content resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/usage/api/account) that created Content
   * resource.
   */
  accountSid?: string | null;
  /**
   * Contains the whatsapp approval information for the Content resource, with fields such as
   * approval status, rejection reason, and category, amongst others.
   */
  whatsapp?: unknown;
  /** The URL of the resource, relative to `https://content.twilio.com`. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contentV1ContentApprovalFetchTwilioContentProperties: s.Shape<ContentV1ContentApprovalFetchTwilioContent> =
  {
    sid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    whatsapp: s.optional(s.unknown()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
    },
  };

export const contentV1ContentApprovalFetchTwilioContentInternalSchema: Schema<ContentV1ContentApprovalFetchTwilioContent> =
  s.object<ContentV1ContentApprovalFetchTwilioContent>(contentV1ContentApprovalFetchTwilioContentProperties, {
    additionalProperties: s.json(),
  });

export const contentV1ContentApprovalFetchTwilioContentSchema: Schema<ContentV1ContentApprovalFetchTwilioContent> =
  s.lazySchema(() =>
    s.object<ContentV1ContentApprovalFetchTwilioContent>(
      {
        ...contentV1ContentApprovalFetchTwilioContentProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^HX[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentV1ContentAndApprovalsTwilioContent = {
  /**
   * The date and time in GMT that the resource was created specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateCreated?: Date | null;
  /**
   * The date and time in GMT that the resource was last updated specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: Date | null;
  /** The unique string that that we created to identify the Content resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/usage/api/account) that created Content
   * resource.
   */
  accountSid?: string | null;
  /** A string name used to describe the Content resource. Not visible to the end recipient. */
  friendlyName?: string | null;
  /**
   * Two-letter (ISO 639-1) language code (e.g., en) identifying the language the Content resource
   * is in.
   */
  language?: string | null;
  /**
   * Defines the default placeholder values for variables included in the Content resource. e.g.
   * {"1": "Customer_Name"}.
   */
  variables?: Record<string, unknown> | null;
  /**
   * The [Content types](https://www.twilio.com/docs/content/content-types-overview) (e.g.
   * twilio/text) for this Content resource.
   */
  types?: Record<string, unknown> | null;
  /** The submitted information and approval request status of the Content resource. */
  approvalRequests?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contentV1ContentAndApprovalsTwilioContentProperties: s.Shape<ContentV1ContentAndApprovalsTwilioContent> =
  {
    dateCreated: s.optionalNullable(s.dateTime()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    sid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    friendlyName: s.optionalNullable(s.string()),
    language: s.optionalNullable(s.string()),
    variables: s.optionalNullable(s.record(s.string(), s.unknown())),
    types: s.optionalNullable(s.record(s.string(), s.unknown())),
    approvalRequests: s.optionalNullable(s.record(s.string(), s.unknown())),
    _keysMap: {
      dateCreated: "date_created",
      dateUpdated: "date_updated",
      accountSid: "account_sid",
      friendlyName: "friendly_name",
      approvalRequests: "approval_requests",
    },
  };

export const contentV1ContentAndApprovalsTwilioContentInternalSchema: Schema<ContentV1ContentAndApprovalsTwilioContent> =
  s.object<ContentV1ContentAndApprovalsTwilioContent>(contentV1ContentAndApprovalsTwilioContentProperties, {
    additionalProperties: s.json(),
  });

export const contentV1ContentAndApprovalsTwilioContentSchema: Schema<ContentV1ContentAndApprovalsTwilioContent> =
  s.lazySchema(() =>
    s.object<ContentV1ContentAndApprovalsTwilioContent>(
      {
        ...contentV1ContentAndApprovalsTwilioContentProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^HX[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

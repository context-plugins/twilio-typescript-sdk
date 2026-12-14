import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentV1LegacyContentTwilioContent = {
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
  variables?: unknown;
  /**
   * The [Content types](https://www.twilio.com/docs/content/content-types-overview) (e.g.
   * twilio/text) for this Content resource.
   */
  types?: unknown;
  /**
   * The string name of the legacy content template associated with this Content resource, unique
   * across all template names for its account. Only lowercase letters, numbers and underscores are
   * allowed
   */
  legacyTemplateName?: string | null;
  /** The string body field of the legacy content template associated with this Content resource */
  legacyBody?: string | null;
  /** The URL of the resource, relative to `https://content.twilio.com`. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contentV1LegacyContentTwilioContentProperties: s.Shape<ContentV1LegacyContentTwilioContent> = {
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  language: s.optionalNullable(s.string()),
  variables: s.optional(s.unknown()),
  types: s.optional(s.unknown()),
  legacyTemplateName: s.optionalNullable(s.string()),
  legacyBody: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    accountSid: "account_sid",
    friendlyName: "friendly_name",
    legacyTemplateName: "legacy_template_name",
    legacyBody: "legacy_body",
  },
};

export const contentV1LegacyContentTwilioContentInternalSchema: Schema<ContentV1LegacyContentTwilioContent> =
  s.object<ContentV1LegacyContentTwilioContent>(contentV1LegacyContentTwilioContentProperties, {
    additionalProperties: s.json(),
  });

export const contentV1LegacyContentTwilioContentSchema: Schema<ContentV1LegacyContentTwilioContent> =
  s.lazySchema(() =>
    s.object<ContentV1LegacyContentTwilioContent>(
      {
        ...contentV1LegacyContentTwilioContentProperties,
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

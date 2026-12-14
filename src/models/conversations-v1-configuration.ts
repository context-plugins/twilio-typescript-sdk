import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConversationsV1Configuration = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this
   * configuration.
   */
  accountSid?: string | null;
  /**
   * The SID of the default [Conversation
   * Service](https://www.twilio.com/docs/conversations/api/service-resource) used when creating a
   * conversation.
   */
  defaultChatServiceSid?: string | null;
  /**
   * The SID of the default [Messaging
   * Service](https://www.twilio.com/docs/messaging/api/service-resource) used when creating a
   * conversation.
   */
  defaultMessagingServiceSid?: string | null;
  /**
   * Default ISO8601 duration when conversation will be switched to `inactive` state. Minimum value
   * for this timer is 1 minute.
   */
  defaultInactiveTimer?: string | null;
  /**
   * Default ISO8601 duration when conversation will be switched to `closed` state. Minimum value
   * for this timer is 10 minutes.
   */
  defaultClosedTimer?: string | null;
  /** An absolute API resource URL for this global configuration. */
  url?: string | null;
  /**
   * Contains absolute API resource URLs to access the webhook and default service configurations.
   */
  links?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV1ConfigurationProperties: s.Shape<ConversationsV1Configuration> = {
  accountSid: s.optionalNullable(s.string()),
  defaultChatServiceSid: s.optionalNullable(s.string()),
  defaultMessagingServiceSid: s.optionalNullable(s.string()),
  defaultInactiveTimer: s.optionalNullable(s.string()),
  defaultClosedTimer: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  links: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    accountSid: "account_sid",
    defaultChatServiceSid: "default_chat_service_sid",
    defaultMessagingServiceSid: "default_messaging_service_sid",
    defaultInactiveTimer: "default_inactive_timer",
    defaultClosedTimer: "default_closed_timer",
  },
};

export const conversationsV1ConfigurationInternalSchema: Schema<ConversationsV1Configuration> =
  s.object<ConversationsV1Configuration>(conversationsV1ConfigurationProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV1ConfigurationSchema: Schema<ConversationsV1Configuration> = s.lazySchema(() =>
  s.object<ConversationsV1Configuration>(
    {
      ...conversationsV1ConfigurationProperties,
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      defaultChatServiceSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      ),
      defaultMessagingServiceSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MG[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

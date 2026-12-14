import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConversationsV1ServiceServiceConfigurationServiceNotification = {
  /**
   * The unique ID of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for
   * this configuration.
   */
  accountSid?: string | null;
  /**
   * The SID of the [Conversation
   * Service](https://www.twilio.com/docs/conversations/api/service-resource) the Configuration
   * applies to.
   */
  chatServiceSid?: string | null;
  /** The Push Notification configuration for New Messages. */
  newMessage?: unknown;
  /** The Push Notification configuration for being added to a Conversation. */
  addedToConversation?: unknown;
  /** The Push Notification configuration for being removed from a Conversation. */
  removedFromConversation?: unknown;
  /** Weather the notification logging is enabled. */
  logEnabled?: boolean | null;
  /** An absolute API resource URL for this configuration. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV1ServiceServiceConfigurationServiceNotificationProperties: s.Shape<ConversationsV1ServiceServiceConfigurationServiceNotification> =
  {
    accountSid: s.optionalNullable(s.string()),
    chatServiceSid: s.optionalNullable(s.string()),
    newMessage: s.optional(s.unknown()),
    addedToConversation: s.optional(s.unknown()),
    removedFromConversation: s.optional(s.unknown()),
    logEnabled: s.optionalNullable(s.boolean()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      chatServiceSid: "chat_service_sid",
      newMessage: "new_message",
      addedToConversation: "added_to_conversation",
      removedFromConversation: "removed_from_conversation",
      logEnabled: "log_enabled",
    },
  };

export const conversationsV1ServiceServiceConfigurationServiceNotificationInternalSchema: Schema<ConversationsV1ServiceServiceConfigurationServiceNotification> =
  s.object<ConversationsV1ServiceServiceConfigurationServiceNotification>(
    conversationsV1ServiceServiceConfigurationServiceNotificationProperties,
    { additionalProperties: s.json() },
  );

export const conversationsV1ServiceServiceConfigurationServiceNotificationSchema: Schema<ConversationsV1ServiceServiceConfigurationServiceNotification> =
  s.lazySchema(() =>
    s.object<ConversationsV1ServiceServiceConfigurationServiceNotification>(
      {
        ...conversationsV1ServiceServiceConfigurationServiceNotificationProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        chatServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

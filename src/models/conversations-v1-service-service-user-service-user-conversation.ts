import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceUserConversationEnumNotificationLevelSchema,
  type ServiceUserConversationEnumNotificationLevel,
} from "./service-user-conversation-enum-notification-level.js";
import {
  serviceUserConversationEnumStateSchema,
  type ServiceUserConversationEnumState,
} from "./service-user-conversation-enum-state.js";

export type ConversationsV1ServiceServiceUserServiceUserConversation = {
  /**
   * The unique ID of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for
   * this conversation.
   */
  accountSid?: string | null;
  /**
   * The unique ID of the [Conversation
   * Service](https://www.twilio.com/docs/conversations/api/service-resource) this conversation
   * belongs to.
   */
  chatServiceSid?: string | null;
  /**
   * The unique ID of the
   * [Conversation](https://www.twilio.com/docs/conversations/api/conversation-resource) for this
   * User Conversation.
   */
  conversationSid?: string | null;
  /** The number of unread Messages in the Conversation for the Participant. */
  unreadMessagesCount?: number | null;
  /** The index of the last Message in the Conversation that the Participant has read. */
  lastReadMessageIndex?: number | null;
  /**
   * The unique ID of the
   * [participant](https://www.twilio.com/docs/conversations/api/conversation-participant-resource)
   * the user conversation belongs to.
   */
  participantSid?: string | null;
  /**
   * The unique string that identifies the [User
   * resource](https://www.twilio.com/docs/conversations/api/user-resource).
   */
  userSid?: string | null;
  /** The human-readable name of this conversation, limited to 256 characters. Optional. */
  friendlyName?: string | null;
  /** The current state of this User Conversation. One of `inactive`, `active` or `closed`. */
  conversationState?: ServiceUserConversationEnumState;
  /** Timer date values representing state update for this conversation. */
  timers?: unknown;
  /**
   * An optional string metadata field you can use to store any data you wish. The string value must
   * contain structurally valid JSON if specified. **Note** that if the attributes are not set "{}"
   * will be returned.
   */
  attributes?: string | null;
  /** The date that this conversation was created, given in ISO 8601 format. */
  dateCreated?: Date | null;
  /** The date that this conversation was last updated, given in ISO 8601 format. */
  dateUpdated?: Date | null;
  /** Identity of the creator of this Conversation. */
  createdBy?: string | null;
  /** The Notification Level of this User Conversation. One of `default` or `muted`. */
  notificationLevel?: ServiceUserConversationEnumNotificationLevel;
  /**
   * An application-defined string that uniquely identifies the Conversation resource. It can be
   * used to address the resource in place of the resource's `conversation_sid` in the URL.
   */
  uniqueName?: string | null;
  url?: string | null;
  /**
   * Contains absolute URLs to access the
   * [participant](https://www.twilio.com/docs/conversations/api/conversation-participant-resource)
   * and [conversation](https://www.twilio.com/docs/conversations/api/conversation-resource) of this
   * conversation.
   */
  links?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV1ServiceServiceUserServiceUserConversationProperties: s.Shape<ConversationsV1ServiceServiceUserServiceUserConversation> =
  {
    accountSid: s.optionalNullable(s.string()),
    chatServiceSid: s.optionalNullable(s.string()),
    conversationSid: s.optionalNullable(s.string()),
    unreadMessagesCount: s.optionalNullable(s.int()),
    lastReadMessageIndex: s.optionalNullable(s.int()),
    participantSid: s.optionalNullable(s.string()),
    userSid: s.optionalNullable(s.string()),
    friendlyName: s.optionalNullable(s.string()),
    conversationState: s.optional(s.lazy(() => serviceUserConversationEnumStateSchema)),
    timers: s.optional(s.unknown()),
    attributes: s.optionalNullable(s.string()),
    dateCreated: s.optionalNullable(s.dateTime()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    createdBy: s.optionalNullable(s.string()),
    notificationLevel: s.optional(s.lazy(() => serviceUserConversationEnumNotificationLevelSchema)),
    uniqueName: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    links: s.optionalNullable(s.record(s.string(), s.unknown())),
    _keysMap: {
      accountSid: "account_sid",
      chatServiceSid: "chat_service_sid",
      conversationSid: "conversation_sid",
      unreadMessagesCount: "unread_messages_count",
      lastReadMessageIndex: "last_read_message_index",
      participantSid: "participant_sid",
      userSid: "user_sid",
      friendlyName: "friendly_name",
      conversationState: "conversation_state",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
      createdBy: "created_by",
      notificationLevel: "notification_level",
      uniqueName: "unique_name",
    },
  };

export const conversationsV1ServiceServiceUserServiceUserConversationInternalSchema: Schema<ConversationsV1ServiceServiceUserServiceUserConversation> =
  s.object<ConversationsV1ServiceServiceUserServiceUserConversation>(
    conversationsV1ServiceServiceUserServiceUserConversationProperties,
    { additionalProperties: s.json() },
  );

export const conversationsV1ServiceServiceUserServiceUserConversationSchema: Schema<ConversationsV1ServiceServiceUserServiceUserConversation> =
  s.lazySchema(() =>
    s.object<ConversationsV1ServiceServiceUserServiceUserConversation>(
      {
        ...conversationsV1ServiceServiceUserServiceUserConversationProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        chatServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
        ),
        conversationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
        ),
        participantSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MB[0-9a-fA-F]{32}$")),
        ),
        userSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^US[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceConversationWithParticipantsEnumStateSchema,
  type ServiceConversationWithParticipantsEnumState,
} from "./service-conversation-with-participants-enum-state.js";

export type ConversationsV1ServiceServiceConversationWithParticipants = {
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
   * The unique ID of the [Messaging
   * Service](https://www.twilio.com/docs/messaging/api/service-resource) this conversation belongs
   * to.
   */
  messagingServiceSid?: string | null;
  /** A 34 character string that uniquely identifies this resource. */
  sid?: string | null;
  /** The human-readable name of this conversation, limited to 256 characters. Optional. */
  friendlyName?: string | null;
  /**
   * An application-defined string that uniquely identifies the resource. It can be used to address
   * the resource in place of the resource's `sid` in the URL.
   */
  uniqueName?: string | null;
  /**
   * An optional string metadata field you can use to store any data you wish. The string value must
   * contain structurally valid JSON if specified. **Note** that if the attributes are not set "{}"
   * will be returned.
   */
  attributes?: string | null;
  /**
   * Current state of this conversation. Can be either `initializing`, `active`, `inactive` or
   * `closed` and defaults to `active`
   */
  state?: ServiceConversationWithParticipantsEnumState;
  /** The date that this resource was created. */
  dateCreated?: Date | null;
  /** The date that this resource was last updated. */
  dateUpdated?: Date | null;
  /** Timer date values representing state update for this conversation. */
  timers?: unknown;
  /**
   * Contains absolute URLs to access the
   * [participants](https://www.twilio.com/docs/conversations/api/conversation-participant-resource),
   * [messages](https://www.twilio.com/docs/conversations/api/conversation-message-resource) and
   * [webhooks](https://www.twilio.com/docs/conversations/api/conversation-scoped-webhook-resource)
   * of this conversation.
   */
  links?: Record<string, unknown> | null;
  bindings?: unknown;
  /** An absolute API resource URL for this conversation. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV1ServiceServiceConversationWithParticipantsProperties: s.Shape<ConversationsV1ServiceServiceConversationWithParticipants> =
  {
    accountSid: s.optionalNullable(s.string()),
    chatServiceSid: s.optionalNullable(s.string()),
    messagingServiceSid: s.optionalNullable(s.string()),
    sid: s.optionalNullable(s.string()),
    friendlyName: s.optionalNullable(s.string()),
    uniqueName: s.optionalNullable(s.string()),
    attributes: s.optionalNullable(s.string()),
    state: s.optional(s.lazy(() => serviceConversationWithParticipantsEnumStateSchema)),
    dateCreated: s.optionalNullable(s.dateTime()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    timers: s.optional(s.unknown()),
    links: s.optionalNullable(s.record(s.string(), s.unknown())),
    bindings: s.optional(s.unknown()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      chatServiceSid: "chat_service_sid",
      messagingServiceSid: "messaging_service_sid",
      friendlyName: "friendly_name",
      uniqueName: "unique_name",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
    },
  };

export const conversationsV1ServiceServiceConversationWithParticipantsInternalSchema: Schema<ConversationsV1ServiceServiceConversationWithParticipants> =
  s.object<ConversationsV1ServiceServiceConversationWithParticipants>(
    conversationsV1ServiceServiceConversationWithParticipantsProperties,
    { additionalProperties: s.json() },
  );

export const conversationsV1ServiceServiceConversationWithParticipantsSchema: Schema<ConversationsV1ServiceServiceConversationWithParticipants> =
  s.lazySchema(() =>
    s.object<ConversationsV1ServiceServiceConversationWithParticipants>(
      {
        ...conversationsV1ServiceServiceConversationWithParticipantsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        chatServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
        ),
        messagingServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MG[0-9a-fA-F]{32}$")),
        ),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

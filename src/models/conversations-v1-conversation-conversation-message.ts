import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConversationsV1ConversationConversationMessage = {
  /**
   * The unique ID of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for
   * this message.
   */
  accountSid?: string | null;
  /**
   * The unique ID of the
   * [Conversation](https://www.twilio.com/docs/conversations/api/conversation-resource) for this
   * message.
   */
  conversationSid?: string | null;
  /** A 34 character string that uniquely identifies this resource. */
  sid?: string | null;
  /**
   * The index of the message within the
   * [Conversation](https://www.twilio.com/docs/conversations/api/conversation-resource). Indices
   * may skip numbers, but will always be in order of when the message was received.
   *
   * @default 0
   */
  index?: number;
  /** The channel specific identifier of the message's author. Defaults to `system`. */
  author?: string | null;
  /** The content of the message, can be up to 1,600 characters long. */
  body?: string | null;
  /**
   * An array of objects that describe the Message's media, if the message contains media. Each
   * object contains these fields: `content_type` with the MIME type of the media, `filename` with
   * the name of the media, `sid` with the SID of the Media resource, and `size` with the media
   * object's file size in bytes. If the Message has no media, this value is `null`.
   */
  media?: unknown[] | null;
  /**
   * A string metadata field you can use to store any data you wish. The string value must contain
   * structurally valid JSON if specified. **Note** that if the attributes are not set "{}" will be
   * returned.
   */
  attributes?: string | null;
  /** The unique ID of messages's author participant. Null in case of `system` sent message. */
  participantSid?: string | null;
  /** The date that this resource was created. */
  dateCreated?: Date | null;
  /** The date that this resource was last updated. `null` if the message has not been edited. */
  dateUpdated?: Date | null;
  /** An absolute API resource API URL for this message. */
  url?: string | null;
  /**
   * An object that contains the summary of delivery statuses for the message to non-chat
   * participants.
   */
  delivery?: unknown;
  /**
   * Contains an absolute API resource URL to access the delivery & read receipts of this message.
   */
  links?: Record<string, unknown> | null;
  /**
   * The unique ID of the multi-channel [Rich Content](https://www.twilio.com/docs/content)
   * template.
   */
  contentSid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV1ConversationConversationMessageProperties: s.Shape<ConversationsV1ConversationConversationMessage> =
  {
    accountSid: s.optionalNullable(s.string()),
    conversationSid: s.optionalNullable(s.string()),
    sid: s.optionalNullable(s.string()),
    index: s.defaulted(s.int(), 0),
    author: s.optionalNullable(s.string()),
    body: s.optionalNullable(s.string()),
    media: s.optionalNullable(s.array(s.unknown())),
    attributes: s.optionalNullable(s.string()),
    participantSid: s.optionalNullable(s.string()),
    dateCreated: s.optionalNullable(s.dateTime()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    url: s.optionalNullable(s.string()),
    delivery: s.optional(s.unknown()),
    links: s.optionalNullable(s.record(s.string(), s.unknown())),
    contentSid: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      conversationSid: "conversation_sid",
      participantSid: "participant_sid",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
      contentSid: "content_sid",
    },
  };

export const conversationsV1ConversationConversationMessageInternalSchema: Schema<ConversationsV1ConversationConversationMessage> =
  s.object<ConversationsV1ConversationConversationMessage>(
    conversationsV1ConversationConversationMessageProperties,
    { additionalProperties: s.json() },
  );

export const conversationsV1ConversationConversationMessageSchema: Schema<ConversationsV1ConversationConversationMessage> =
  s.lazySchema(() =>
    s.object<ConversationsV1ConversationConversationMessage>(
      {
        ...conversationsV1ConversationConversationMessageProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        conversationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
        ),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IM[0-9a-fA-F]{32}$")),
        ),
        participantSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MB[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
        contentSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^HX[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

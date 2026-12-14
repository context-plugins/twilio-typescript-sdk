import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2ParticipantAddressSchema,
  type ConversationsV2ParticipantAddress,
} from "./conversations-v2-participant-address.js";
import { recipientSchema, type Recipient } from "./recipient.js";
import { contentInternalSchema, contentSchema, type Content } from "./unions/content.js";

export type ConversationsV2Communication = {
  /** Communication ID. */
  id: string;
  /** Conversation ID. */
  conversationId: string;
  /** Account ID. */
  accountId: string;
  author: ConversationsV2ParticipantAddress;
  /** The content of the Communication using type field for discrimination. */
  content: Content;
  /** Channel-specific reference ID. */
  channelId?: string;
  /**
   * External resource identifier for this Communication (e.g. MessageSid for SMS/RCS/WhatsApp,
   * TranscriptionSid + MessageIndex for Voice). When set, used for Communication
   * deduplication/uniqueness within a Conversation.
   */
  resourceId?: string;
  /** Communication recipients. */
  recipients: Recipient[];
  /** Timestamp when this Communication was created. */
  createdAt?: Date;
  /** Timestamp when this Communication was last updated. */
  updatedAt?: Date;
  /** ISO 8601 timestamp when the communication occurred. */
  occurredAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2CommunicationProperties: s.Shape<ConversationsV2Communication> = {
  id: s.string(),
  conversationId: s.string(),
  accountId: s.string(),
  author: conversationsV2ParticipantAddressSchema,
  content: contentInternalSchema,
  channelId: s.optional(s.string()),
  resourceId: s.optional(s.string()),
  recipients: s.array(s.lazy(() => recipientSchema)),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
  occurredAt: s.optional(s.dateTime()),
};

export const conversationsV2CommunicationInternalSchema: Schema<ConversationsV2Communication> =
  s.object<ConversationsV2Communication>(conversationsV2CommunicationProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2CommunicationSchema: Schema<ConversationsV2Communication> = s.lazySchema(() =>
  s.object<ConversationsV2Communication>(
    {
      ...conversationsV2CommunicationProperties,
      content: contentSchema,
      resourceId: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);

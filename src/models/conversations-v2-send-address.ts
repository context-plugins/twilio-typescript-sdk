import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelConversationsV2SendAddressSchema,
  type ChannelConversationsV2SendAddress,
} from "./channel-conversations-v2-send-address.js";

export type ConversationsV2SendAddress = {
  /**
   * The address value formatted according to channel type:
   * - SMS: E.164 phone number (such as "+18005550100")
   * - WHATSAPP: Phone number with whatsapp prefix (such as "whatsapp:+18005550100")
   * - RCS: Sender ID or phone number with rcs prefix (such as "rcs:brand_acme_agent" or
   *   "rcs:+18005550100")
   * - CHAT: Customer-defined string identifier
   */
  address: string;
  /**
   * Channel type for sending communications. Note: VOICE is receive-only and not supported for send
   * operations.
   */
  channel: ChannelConversationsV2SendAddress;
  /**
   * Optional Participant ID. If omitted, the system will resolve or create the participant based on
   * address and channel.
   */
  participantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsV2SendAddressSchema: Schema<ConversationsV2SendAddress> =
  s.object<ConversationsV2SendAddress>(
    {
      address: s.string(),
      channel: channelConversationsV2SendAddressSchema,
      participantId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

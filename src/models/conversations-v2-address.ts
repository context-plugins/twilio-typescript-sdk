import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelConversationOrchestratorSchema,
  type ChannelConversationOrchestrator,
} from "./channel-conversation-orchestrator.js";

export type ConversationsV2Address = {
  /** The channel for Communication. */
  channel: ChannelConversationOrchestrator;
  /**
   * The address value formatted according to channel type:
   * - SMS/VOICE: E.164 phone number (such as "+18005550100")
   * - WHATSAPP: Phone number with whatsapp prefix (such as "whatsapp:+18005550100")
   * - RCS: Sender ID or phone number with rcs prefix (such as "rcs:brand_acme_agent" or
   *   "rcs:+18005550100")
   * - CHAT: Customer-defined string identifier
   */
  address: string;
  /** Channel-specific ID for correlating Communications. */
  channelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsV2AddressSchema: Schema<ConversationsV2Address> = s.object<ConversationsV2Address>(
  {
    channel: channelConversationOrchestratorSchema,
    address: s.string(),
    channelId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

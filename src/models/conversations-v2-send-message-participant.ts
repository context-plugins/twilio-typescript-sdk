import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelConversationsV2SendMessageParticipantSchema,
  type ChannelConversationsV2SendMessageParticipant,
} from "./channel-conversations-v2-send-message-participant.js";

/**
 * Identifies a participant for an Action. Supports three resolution modes:
 * 1. participantId + channel: Resolves address from participant's registered addresses
 * 2. participantId only: Resolves when participant has exactly one address
 * 3. address + channel: Uses explicit address
 */
export type ConversationsV2SendMessageParticipant = {
  /** Participant ID to resolve address from. */
  participantId?: string;
  /** Explicit address formatted according to channel type. */
  address?: string;
  /** Channel type for address resolution. */
  channel?: ChannelConversationsV2SendMessageParticipant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsV2SendMessageParticipantSchema: Schema<ConversationsV2SendMessageParticipant> =
  s.object<ConversationsV2SendMessageParticipant>(
    {
      participantId: s.optional(s.string()),
      address: s.optional(s.string()),
      channel: s.optional(s.lazy(() => channelConversationsV2SendMessageParticipantSchema)),
    },
    { additionalProperties: s.json() },
  );

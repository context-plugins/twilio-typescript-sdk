import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Channel type for address resolution. */
export const ChannelConversationsV2SendMessageParticipant = {
  Voice: "VOICE",
  Sms: "SMS",
  Rcs: "RCS",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
} as const;
export type ChannelConversationsV2SendMessageParticipant =
  | (typeof ChannelConversationsV2SendMessageParticipant)[keyof typeof ChannelConversationsV2SendMessageParticipant]
  | (string & {});

export const channelConversationsV2SendMessageParticipantSchema: EnumSchema<ChannelConversationsV2SendMessageParticipant> =
  s.enumOf<ChannelConversationsV2SendMessageParticipant>(ChannelConversationsV2SendMessageParticipant);

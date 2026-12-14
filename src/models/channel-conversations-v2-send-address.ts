import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Channel type for sending communications. Note: VOICE is receive-only and not supported for send
 * operations.
 */
export const ChannelConversationsV2SendAddress = {
  Sms: "SMS",
  Rcs: "RCS",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
} as const;
export type ChannelConversationsV2SendAddress =
  | (typeof ChannelConversationsV2SendAddress)[keyof typeof ChannelConversationsV2SendAddress]
  | (string & {});

export const channelConversationsV2SendAddressSchema: EnumSchema<ChannelConversationsV2SendAddress> =
  s.enumOf<ChannelConversationsV2SendAddress>(ChannelConversationsV2SendAddress);

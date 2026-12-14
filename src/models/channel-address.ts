import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ChannelAddress = {
  Voice: "VOICE",
  Sms: "SMS",
  Rcs: "RCS",
  Email: "EMAIL",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
  Api: "API",
  System: "SYSTEM",
} as const;
export type ChannelAddress = (typeof ChannelAddress)[keyof typeof ChannelAddress] | (string & {});

export const channelAddressSchema: EnumSchema<ChannelAddress> = s.enumOf<ChannelAddress>(ChannelAddress);

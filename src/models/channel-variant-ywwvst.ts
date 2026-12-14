import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ChannelVariantYwwvst = {
  Voice: "VOICE",
  Sms: "SMS",
  Rcs: "RCS",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
} as const;
export type ChannelVariantYwwvst =
  | (typeof ChannelVariantYwwvst)[keyof typeof ChannelVariantYwwvst]
  | (string & {});

export const channelVariantYwwvstSchema: EnumSchema<ChannelVariantYwwvst> =
  s.enumOf<ChannelVariantYwwvst>(ChannelVariantYwwvst);

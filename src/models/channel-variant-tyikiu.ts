import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Channel type for the Participant address. */
export const ChannelVariantTyikiu = {
  Voice: "VOICE",
  Sms: "SMS",
  Rcs: "RCS",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
} as const;
export type ChannelVariantTyikiu =
  | (typeof ChannelVariantTyikiu)[keyof typeof ChannelVariantTyikiu]
  | (string & {});

export const channelVariantTyikiuSchema: EnumSchema<ChannelVariantTyikiu> =
  s.enumOf<ChannelVariantTyikiu>(ChannelVariantTyikiu);

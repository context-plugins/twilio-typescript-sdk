import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `voice_url` */
export const VoiceMethodUpdateSipDomain = {
  Get: "GET",
  Post: "POST",
} as const;
export type VoiceMethodUpdateSipDomain =
  | (typeof VoiceMethodUpdateSipDomain)[keyof typeof VoiceMethodUpdateSipDomain]
  | (string & {});

export const voiceMethodUpdateSipDomainSchema: EnumSchema<VoiceMethodUpdateSipDomain> =
  s.enumOf<VoiceMethodUpdateSipDomain>(VoiceMethodUpdateSipDomain);

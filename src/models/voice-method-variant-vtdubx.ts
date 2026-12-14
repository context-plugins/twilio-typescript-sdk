import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `voice_url`. Can be: `GET` or `POST`. */
export const VoiceMethodVariantVtdubx = {
  Get: "GET",
  Post: "POST",
} as const;
export type VoiceMethodVariantVtdubx =
  | (typeof VoiceMethodVariantVtdubx)[keyof typeof VoiceMethodVariantVtdubx]
  | (string & {});

export const voiceMethodVariantVtdubxSchema: EnumSchema<VoiceMethodVariantVtdubx> =
  s.enumOf<VoiceMethodVariantVtdubx>(VoiceMethodVariantVtdubx);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `voice_fallback_url`. Can be: `GET` or `POST`. */
export const VoiceFallbackMethodVariantSsuqwc = {
  Get: "GET",
  Post: "POST",
} as const;
export type VoiceFallbackMethodVariantSsuqwc =
  | (typeof VoiceFallbackMethodVariantSsuqwc)[keyof typeof VoiceFallbackMethodVariantSsuqwc]
  | (string & {});

export const voiceFallbackMethodVariantSsuqwcSchema: EnumSchema<VoiceFallbackMethodVariantSsuqwc> =
  s.enumOf<VoiceFallbackMethodVariantSsuqwc>(VoiceFallbackMethodVariantSsuqwc);

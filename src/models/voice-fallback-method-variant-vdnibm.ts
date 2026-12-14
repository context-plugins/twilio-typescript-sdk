import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method that we should use to call `voice_fallback_url`. Can be: `GET` or `POST` and
 * defaults to `POST`.
 */
export const VoiceFallbackMethodVariantVdnibm = {
  Get: "GET",
  Post: "POST",
} as const;
export type VoiceFallbackMethodVariantVdnibm =
  | (typeof VoiceFallbackMethodVariantVdnibm)[keyof typeof VoiceFallbackMethodVariantVdnibm]
  | (string & {});

export const voiceFallbackMethodVariantVdnibmSchema: EnumSchema<VoiceFallbackMethodVariantVdnibm> =
  s.enumOf<VoiceFallbackMethodVariantVdnibm>(VoiceFallbackMethodVariantVdnibm);

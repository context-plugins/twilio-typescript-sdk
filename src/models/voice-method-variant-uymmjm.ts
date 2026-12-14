import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method that we should use to call `voice_url`. Can be: `GET` or `POST` and defaults to
 * `POST`.
 */
export const VoiceMethodVariantUymmjm = {
  Get: "GET",
  Post: "POST",
} as const;
export type VoiceMethodVariantUymmjm =
  | (typeof VoiceMethodVariantUymmjm)[keyof typeof VoiceMethodVariantUymmjm]
  | (string & {});

export const voiceMethodVariantUymmjmSchema: EnumSchema<VoiceMethodVariantUymmjm> =
  s.enumOf<VoiceMethodVariantUymmjm>(VoiceMethodVariantUymmjm);

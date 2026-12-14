import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `voice_status_callback_url`. Can be: `GET` or `POST`. */
export const VoiceStatusCallbackMethodVariantQqkszq = {
  Get: "GET",
  Post: "POST",
} as const;
export type VoiceStatusCallbackMethodVariantQqkszq =
  | (typeof VoiceStatusCallbackMethodVariantQqkszq)[keyof typeof VoiceStatusCallbackMethodVariantQqkszq]
  | (string & {});

export const voiceStatusCallbackMethodVariantQqkszqSchema: EnumSchema<VoiceStatusCallbackMethodVariantQqkszq> =
  s.enumOf<VoiceStatusCallbackMethodVariantQqkszq>(VoiceStatusCallbackMethodVariantQqkszq);

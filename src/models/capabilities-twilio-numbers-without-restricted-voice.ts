import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A mapping of capabilities this hosted phone number will have enabled on Twilio's platform. */
export type CapabilitiesTwilioNumbersWithoutRestrictedVoice = {
  mms?: boolean;
  sms?: boolean;
  voice?: boolean;
  fax?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitiesTwilioNumbersWithoutRestrictedVoiceSchema: Schema<CapabilitiesTwilioNumbersWithoutRestrictedVoice> =
  s.object<CapabilitiesTwilioNumbersWithoutRestrictedVoice>(
    {
      mms: s.optional(s.boolean()),
      sms: s.optional(s.boolean()),
      voice: s.optional(s.boolean()),
      fax: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

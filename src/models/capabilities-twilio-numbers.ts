import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The set of Boolean properties that describes the SMS, MMS, Voice, and Fax capabilities of the
 * phone number.
 */
export type CapabilitiesTwilioNumbers = {
  voice?: boolean;
  restrictedVoice?: boolean;
  sms?: boolean;
  restrictedSms?: boolean;
  mms?: boolean;
  restrictedMms?: boolean;
  fax?: boolean;
  restrictedFax?: boolean;
  sip?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitiesTwilioNumbersSchema: Schema<CapabilitiesTwilioNumbers> =
  s.object<CapabilitiesTwilioNumbers>(
    {
      voice: s.optional(s.boolean()),
      restrictedVoice: s.optional(s.boolean()),
      sms: s.optional(s.boolean()),
      restrictedSms: s.optional(s.boolean()),
      mms: s.optional(s.boolean()),
      restrictedMms: s.optional(s.boolean()),
      fax: s.optional(s.boolean()),
      restrictedFax: s.optional(s.boolean()),
      sip: s.optional(s.boolean()),
      _keysMap: {
        voice: "Voice",
        restrictedVoice: "RestrictedVoice",
        sms: "Sms",
        restrictedSms: "RestrictedSms",
        mms: "Mms",
        restrictedMms: "RestrictedMms",
        fax: "Fax",
        restrictedFax: "RestrictedFax",
        sip: "Sip",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Set of booleans describing the capabilities hosted on Twilio's platform. SMS is currently only
 * supported.
 */
export type CapabilitiesTwilioNumbersWithoutRestrictedVoiceWithoutFax = {
  mms?: boolean;
  sms?: boolean;
  voice?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitiesTwilioNumbersWithoutRestrictedVoiceWithoutFaxSchema: Schema<CapabilitiesTwilioNumbersWithoutRestrictedVoiceWithoutFax> =
  s.object<CapabilitiesTwilioNumbersWithoutRestrictedVoiceWithoutFax>(
    {
      mms: s.optional(s.boolean()),
      sms: s.optional(s.boolean()),
      voice: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

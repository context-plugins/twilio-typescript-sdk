import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The capabilities of the phone number. */
export type CapabilitiesTwilioProxy = {
  fax?: boolean;
  mms?: boolean;
  sms?: boolean;
  voice?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitiesTwilioProxySchema: Schema<CapabilitiesTwilioProxy> =
  s.object<CapabilitiesTwilioProxy>(
    {
      fax: s.optional(s.boolean()),
      mms: s.optional(s.boolean()),
      sms: s.optional(s.boolean()),
      voice: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

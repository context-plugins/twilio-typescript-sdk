import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The set of Boolean properties that indicate whether a phone number can receive calls or messages.
 * Capabilities are `Voice`, `SMS`, and `MMS` and each capability can be: `true` or `false`.
 */
export type CapabilitiesVariantPbfouh = {
  mms?: boolean;
  sms?: boolean;
  voice?: boolean;
  fax?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitiesVariantPbfouhSchema: Schema<CapabilitiesVariantPbfouh> =
  s.object<CapabilitiesVariantPbfouh>(
    {
      mms: s.optional(s.boolean()),
      sms: s.optional(s.boolean()),
      voice: s.optional(s.boolean()),
      fax: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

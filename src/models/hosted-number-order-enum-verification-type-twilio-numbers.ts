import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used to verify ownership of the number to be hosted. Can be: `phone-call` or
 * `phone-bill` and the default is `phone-call`.
 */
export const HostedNumberOrderEnumVerificationTypeTwilioNumbers = {
  PhoneCall: "phone-call",
} as const;
export type HostedNumberOrderEnumVerificationTypeTwilioNumbers =
  | (typeof HostedNumberOrderEnumVerificationTypeTwilioNumbers)[keyof typeof HostedNumberOrderEnumVerificationTypeTwilioNumbers]
  | (string & {});

export const hostedNumberOrderEnumVerificationTypeTwilioNumbersSchema: EnumSchema<HostedNumberOrderEnumVerificationTypeTwilioNumbers> =
  s.enumOf<HostedNumberOrderEnumVerificationTypeTwilioNumbers>(
    HostedNumberOrderEnumVerificationTypeTwilioNumbers,
  );

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill = {
  PhoneCall: "phone-call",
  PhoneBill: "phone-bill",
} as const;
export type HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill =
  | (typeof HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill)[keyof typeof HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill]
  | (string & {});

export const hostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebillSchema: EnumSchema<HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill> =
  s.enumOf<HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill>(
    HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill,
  );

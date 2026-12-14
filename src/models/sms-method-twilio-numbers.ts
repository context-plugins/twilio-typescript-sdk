import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method that should be used to request the SmsUrl. Must be either `GET` or `POST`. This
 * will be copied onto the IncomingPhoneNumber resource.
 */
export const SmsMethodTwilioNumbers = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsMethodTwilioNumbers =
  | (typeof SmsMethodTwilioNumbers)[keyof typeof SmsMethodTwilioNumbers]
  | (string & {});

export const smsMethodTwilioNumbersSchema: EnumSchema<SmsMethodTwilioNumbers> =
  s.enumOf<SmsMethodTwilioNumbers>(SmsMethodTwilioNumbers);

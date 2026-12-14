import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use when calling the `sms_url`. Can be: `GET` or `POST`. */
export const SmsMethodUpdateShortCode = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsMethodUpdateShortCode =
  | (typeof SmsMethodUpdateShortCode)[keyof typeof SmsMethodUpdateShortCode]
  | (string & {});

export const smsMethodUpdateShortCodeSchema: EnumSchema<SmsMethodUpdateShortCode> =
  s.enumOf<SmsMethodUpdateShortCode>(SmsMethodUpdateShortCode);

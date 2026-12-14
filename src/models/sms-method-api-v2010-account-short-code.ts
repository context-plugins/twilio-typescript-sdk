import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we use to call the `sms_url`. Can be: `GET` or `POST`. */
export const SmsMethodApiV2010AccountShortCode = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsMethodApiV2010AccountShortCode =
  | (typeof SmsMethodApiV2010AccountShortCode)[keyof typeof SmsMethodApiV2010AccountShortCode]
  | (string & {});

export const smsMethodApiV2010AccountShortCodeSchema: EnumSchema<SmsMethodApiV2010AccountShortCode> =
  s.enumOf<SmsMethodApiV2010AccountShortCode>(SmsMethodApiV2010AccountShortCode);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `sms_url`. Can be: `GET` or `POST`. */
export const SmsMethodVariantHmqdym = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsMethodVariantHmqdym =
  | (typeof SmsMethodVariantHmqdym)[keyof typeof SmsMethodVariantHmqdym]
  | (string & {});

export const smsMethodVariantHmqdymSchema: EnumSchema<SmsMethodVariantHmqdym> =
  s.enumOf<SmsMethodVariantHmqdym>(SmsMethodVariantHmqdym);

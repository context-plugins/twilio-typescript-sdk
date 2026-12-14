import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method that we should use to call `sms_url`. Can be: `GET` or `POST` and defaults to
 * `POST`.
 */
export const SmsMethodVariantEemfnw = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsMethodVariantEemfnw =
  | (typeof SmsMethodVariantEemfnw)[keyof typeof SmsMethodVariantEemfnw]
  | (string & {});

export const smsMethodVariantEemfnwSchema: EnumSchema<SmsMethodVariantEemfnw> =
  s.enumOf<SmsMethodVariantEemfnw>(SmsMethodVariantEemfnw);

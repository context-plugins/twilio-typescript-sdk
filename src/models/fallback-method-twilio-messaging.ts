import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we use to call `fallback_url`. Can be: `GET` or `POST`. */
export const FallbackMethodTwilioMessaging = {
  Get: "GET",
  Post: "POST",
} as const;
export type FallbackMethodTwilioMessaging =
  | (typeof FallbackMethodTwilioMessaging)[keyof typeof FallbackMethodTwilioMessaging]
  | (string & {});

export const fallbackMethodTwilioMessagingSchema: EnumSchema<FallbackMethodTwilioMessaging> =
  s.enumOf<FallbackMethodTwilioMessaging>(FallbackMethodTwilioMessaging);

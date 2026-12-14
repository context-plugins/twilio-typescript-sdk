import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method for the webhook. */
export const CallbackMethodTwilioMessaging = {
  Post: "POST",
  Put: "PUT",
} as const;
export type CallbackMethodTwilioMessaging =
  | (typeof CallbackMethodTwilioMessaging)[keyof typeof CallbackMethodTwilioMessaging]
  | (string & {});

export const callbackMethodTwilioMessagingSchema: EnumSchema<CallbackMethodTwilioMessaging> =
  s.enumOf<CallbackMethodTwilioMessaging>(CallbackMethodTwilioMessaging);

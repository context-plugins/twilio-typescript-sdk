import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method for the fallback webhook. */
export const FallbackMethodTwilioMessagingPut = {
  Post: "POST",
  Put: "PUT",
} as const;
export type FallbackMethodTwilioMessagingPut =
  | (typeof FallbackMethodTwilioMessagingPut)[keyof typeof FallbackMethodTwilioMessagingPut]
  | (string & {});

export const fallbackMethodTwilioMessagingPutSchema: EnumSchema<FallbackMethodTwilioMessagingPut> =
  s.enumOf<FallbackMethodTwilioMessagingPut>(FallbackMethodTwilioMessagingPut);

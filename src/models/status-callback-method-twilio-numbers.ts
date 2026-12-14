import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional. The Status Callback Method attached to the IncomingPhoneNumber resource. */
export const StatusCallbackMethodTwilioNumbers = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodTwilioNumbers =
  | (typeof StatusCallbackMethodTwilioNumbers)[keyof typeof StatusCallbackMethodTwilioNumbers]
  | (string & {});

export const statusCallbackMethodTwilioNumbersSchema: EnumSchema<StatusCallbackMethodTwilioNumbers> =
  s.enumOf<StatusCallbackMethodTwilioNumbers>(StatusCallbackMethodTwilioNumbers);

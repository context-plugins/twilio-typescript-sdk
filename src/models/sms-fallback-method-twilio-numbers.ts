import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method that should be used to request the SmsFallbackUrl. Must be either `GET` or
 * `POST`. This will be copied onto the IncomingPhoneNumber resource.
 */
export const SmsFallbackMethodTwilioNumbers = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsFallbackMethodTwilioNumbers =
  | (typeof SmsFallbackMethodTwilioNumbers)[keyof typeof SmsFallbackMethodTwilioNumbers]
  | (string & {});

export const smsFallbackMethodTwilioNumbersSchema: EnumSchema<SmsFallbackMethodTwilioNumbers> =
  s.enumOf<SmsFallbackMethodTwilioNumbers>(SmsFallbackMethodTwilioNumbers);

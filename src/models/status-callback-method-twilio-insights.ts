import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** HTTP method provided for status callback URL. */
export const StatusCallbackMethodTwilioInsights = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodTwilioInsights =
  | (typeof StatusCallbackMethodTwilioInsights)[keyof typeof StatusCallbackMethodTwilioInsights]
  | (string & {});

export const statusCallbackMethodTwilioInsightsSchema: EnumSchema<StatusCallbackMethodTwilioInsights> =
  s.enumOf<StatusCallbackMethodTwilioInsights>(StatusCallbackMethodTwilioInsights);

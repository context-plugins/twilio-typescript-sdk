import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeTwilioInsightsSchema, type TypeTwilioInsights } from "./type-twilio-insights.js";

export type InterruptEvent = {
  /** Type of interruption event. */
  type?: TypeTwilioInsights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interruptEventSchema: Schema<InterruptEvent> = s.object<InterruptEvent>(
  {
    type: s.optional(s.lazy(() => typeTwilioInsightsSchema)),
  },
  { additionalProperties: s.json() },
);

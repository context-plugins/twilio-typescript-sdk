import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of interruption event. */
export const TypeTwilioInsights = {
  Dtmf: "DTMF",
  Speech: "SPEECH",
} as const;
export type TypeTwilioInsights = (typeof TypeTwilioInsights)[keyof typeof TypeTwilioInsights] | (string & {});

export const typeTwilioInsightsSchema: EnumSchema<TypeTwilioInsights> =
  s.enumOf<TypeTwilioInsights>(TypeTwilioInsights);

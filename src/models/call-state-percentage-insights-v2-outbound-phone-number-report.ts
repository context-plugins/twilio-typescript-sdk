import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Percentage of calls made in each state. */
export type CallStatePercentageInsightsV2OutboundPhoneNumberReport = {
  /** Percentage of completed outbound calls. */
  completed?: number;
  /** Percentage of failed outbound calls. */
  fail?: number;
  /** Percentage of busy outbound calls. */
  busy?: number;
  /** Percentage of no-answer outbound calls. */
  noanswer?: number;
  /** Percentage of canceled outbound calls. */
  canceled?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callStatePercentageInsightsV2OutboundPhoneNumberReportSchema: Schema<CallStatePercentageInsightsV2OutboundPhoneNumberReport> =
  s.object<CallStatePercentageInsightsV2OutboundPhoneNumberReport>(
    {
      completed: s.optional(s.float64()),
      fail: s.optional(s.float64()),
      busy: s.optional(s.float64()),
      noanswer: s.optional(s.float64()),
      canceled: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );

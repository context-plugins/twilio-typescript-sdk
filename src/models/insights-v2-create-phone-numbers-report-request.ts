import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { phoneNumberReportFilterSchema, type PhoneNumberReportFilter } from "./phone-number-report-filter.js";
import {
  timeRangeInsightsV2CreatePhoneNumbersReportRequestSchema,
  type TimeRangeInsightsV2CreatePhoneNumbersReportRequest,
} from "./time-range-insights-v2-create-phone-numbers-report-request.js";

export type InsightsV2CreatePhoneNumbersReportRequest = {
  timeRange?: TimeRangeInsightsV2CreatePhoneNumbersReportRequest;
  filters?: PhoneNumberReportFilter[];
  /** The number of max available top Phone Numbers to generate. @default 1000 */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insightsV2CreatePhoneNumbersReportRequestProperties: s.Shape<InsightsV2CreatePhoneNumbersReportRequest> =
  {
    timeRange: s.optional(s.lazy(() => timeRangeInsightsV2CreatePhoneNumbersReportRequestSchema)),
    filters: s.optional(s.array(s.lazy(() => phoneNumberReportFilterSchema))),
    size: s.defaulted(s.int(), 1000),
    _keysMap: {
      timeRange: "time_range",
    },
  };

export const insightsV2CreatePhoneNumbersReportRequestInternalSchema: Schema<InsightsV2CreatePhoneNumbersReportRequest> =
  s.object<InsightsV2CreatePhoneNumbersReportRequest>(insightsV2CreatePhoneNumbersReportRequestProperties, {
    additionalProperties: s.json(),
  });

export const insightsV2CreatePhoneNumbersReportRequestSchema: Schema<InsightsV2CreatePhoneNumbersReportRequest> =
  s.lazySchema(() =>
    s.object<InsightsV2CreatePhoneNumbersReportRequest>(
      {
        ...insightsV2CreatePhoneNumbersReportRequestProperties,
        size: s.defaulted(s.int().check(s.gte(1), s.lte(6000)), 1000),
      },
      { additionalProperties: s.json() },
    ),
  );

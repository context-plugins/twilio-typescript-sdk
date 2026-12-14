import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportFilterSchema, type ReportFilter } from "./report-filter.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type InsightsV2CreateAccountReportRequest = {
  /**
   * Optional start and end date time for the report window. Defaults to the most recent 7 days when
   * omitted.
   */
  timeRange?: TimeRange;
  filters?: ReportFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightsV2CreateAccountReportRequestSchema: Schema<InsightsV2CreateAccountReportRequest> =
  s.object<InsightsV2CreateAccountReportRequest>(
    {
      timeRange: s.optional(s.lazy(() => timeRangeSchema)),
      filters: s.optional(s.array(s.lazy(() => reportFilterSchema))),
      _keysMap: {
        timeRange: "time_range",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeRangeInsightsV2CreatePhoneNumbersReportRequest = {
  /** Start date time of the report */
  startDatetime?: Date;
  /** End date time of the report */
  endDatetime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeRangeInsightsV2CreatePhoneNumbersReportRequestSchema: Schema<TimeRangeInsightsV2CreatePhoneNumbersReportRequest> =
  s.object<TimeRangeInsightsV2CreatePhoneNumbersReportRequest>(
    {
      startDatetime: s.optional(s.dateTime()),
      endDatetime: s.optional(s.dateTime()),
      _keysMap: {
        startDatetime: "start_datetime",
        endDatetime: "end_datetime",
      },
    },
    { additionalProperties: s.json() },
  );

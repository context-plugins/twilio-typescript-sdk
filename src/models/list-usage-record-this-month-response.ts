import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountUsageUsageRecordUsageRecordThisMonthInternalSchema,
  apiV2010AccountUsageUsageRecordUsageRecordThisMonthSchema,
  type ApiV2010AccountUsageUsageRecordUsageRecordThisMonth,
} from "./api-v2010-account-usage-usage-record-usage-record-this-month.js";

export type ListUsageRecordThisMonthResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  usageRecords?: ApiV2010AccountUsageUsageRecordUsageRecordThisMonth[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listUsageRecordThisMonthResponseProperties: s.Shape<ListUsageRecordThisMonthResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  usageRecords: s.optional(
    s.array(s.lazy(() => apiV2010AccountUsageUsageRecordUsageRecordThisMonthInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    usageRecords: "usage_records",
  },
};

export const listUsageRecordThisMonthResponseInternalSchema: Schema<ListUsageRecordThisMonthResponse> =
  s.object<ListUsageRecordThisMonthResponse>(listUsageRecordThisMonthResponseProperties, {
    additionalProperties: s.json(),
  });

export const listUsageRecordThisMonthResponseSchema: Schema<ListUsageRecordThisMonthResponse> = s.lazySchema(
  () =>
    s.object<ListUsageRecordThisMonthResponse>(
      {
        ...listUsageRecordThisMonthResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        usageRecords: s.optional(
          s.array(s.lazy(() => apiV2010AccountUsageUsageRecordUsageRecordThisMonthSchema)),
        ),
      },
      { additionalProperties: s.json() },
    ),
);

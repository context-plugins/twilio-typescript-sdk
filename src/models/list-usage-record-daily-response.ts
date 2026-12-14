import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountUsageUsageRecordUsageRecordDailyInternalSchema,
  apiV2010AccountUsageUsageRecordUsageRecordDailySchema,
  type ApiV2010AccountUsageUsageRecordUsageRecordDaily,
} from "./api-v2010-account-usage-usage-record-usage-record-daily.js";

export type ListUsageRecordDailyResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  usageRecords?: ApiV2010AccountUsageUsageRecordUsageRecordDaily[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listUsageRecordDailyResponseProperties: s.Shape<ListUsageRecordDailyResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  usageRecords: s.optional(
    s.array(s.lazy(() => apiV2010AccountUsageUsageRecordUsageRecordDailyInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    usageRecords: "usage_records",
  },
};

export const listUsageRecordDailyResponseInternalSchema: Schema<ListUsageRecordDailyResponse> =
  s.object<ListUsageRecordDailyResponse>(listUsageRecordDailyResponseProperties, {
    additionalProperties: s.json(),
  });

export const listUsageRecordDailyResponseSchema: Schema<ListUsageRecordDailyResponse> = s.lazySchema(() =>
  s.object<ListUsageRecordDailyResponse>(
    {
      ...listUsageRecordDailyResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      usageRecords: s.optional(s.array(s.lazy(() => apiV2010AccountUsageUsageRecordUsageRecordDailySchema))),
    },
    { additionalProperties: s.json() },
  ),
);

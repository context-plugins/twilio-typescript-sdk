import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportMetadataSchema, type ReportMetadata } from "./report-metadata.js";
import { reportStatusSchema, type ReportStatus } from "./report-status.js";

export type InsightsV2CreateReportResponse = {
  /** The unique SID identifier of the Account. */
  accountSid?: string;
  /** The report identifier as Voice Insights Report TTID. */
  reportId?: string;
  /** The status of the report. */
  status?: ReportStatus;
  requestMeta?: ReportMetadata;
  /** The URL of this resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insightsV2CreateReportResponseProperties: s.Shape<InsightsV2CreateReportResponse> = {
  accountSid: s.optional(s.string()),
  reportId: s.optional(s.string()),
  status: s.optional(s.lazy(() => reportStatusSchema)),
  requestMeta: s.optional(s.lazy(() => reportMetadataSchema)),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    reportId: "report_id",
    requestMeta: "request_meta",
  },
};

export const insightsV2CreateReportResponseInternalSchema: Schema<InsightsV2CreateReportResponse> =
  s.object<InsightsV2CreateReportResponse>(insightsV2CreateReportResponseProperties, {
    additionalProperties: s.json(),
  });

export const insightsV2CreateReportResponseSchema: Schema<InsightsV2CreateReportResponse> = s.lazySchema(() =>
  s.object<InsightsV2CreateReportResponse>(
    {
      ...insightsV2CreateReportResponseProperties,
      accountSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

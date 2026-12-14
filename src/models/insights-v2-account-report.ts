import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountReportSchema, type AccountReport } from "./account-report.js";
import { reportMetadataSchema, type ReportMetadata } from "./report-metadata.js";
import { reportStatusSchema, type ReportStatus } from "./report-status.js";

export type InsightsV2AccountReport = {
  /** The unique SID identifier of the Account. */
  accountSid?: string;
  /** The account level report identifier as Voice Insights Report TTID. */
  reportId?: string;
  /** The status of the report. */
  status?: ReportStatus;
  requestMeta?: ReportMetadata;
  report?: AccountReport;
  /** The URL of this resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insightsV2AccountReportProperties: s.Shape<InsightsV2AccountReport> = {
  accountSid: s.optional(s.string()),
  reportId: s.optional(s.string()),
  status: s.optional(s.lazy(() => reportStatusSchema)),
  requestMeta: s.optional(s.lazy(() => reportMetadataSchema)),
  report: s.optional(s.lazy(() => accountReportSchema)),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    reportId: "report_id",
    requestMeta: "request_meta",
  },
};

export const insightsV2AccountReportInternalSchema: Schema<InsightsV2AccountReport> =
  s.object<InsightsV2AccountReport>(insightsV2AccountReportProperties, { additionalProperties: s.json() });

export const insightsV2AccountReportSchema: Schema<InsightsV2AccountReport> = s.lazySchema(() =>
  s.object<InsightsV2AccountReport>(
    {
      ...insightsV2AccountReportProperties,
      accountSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

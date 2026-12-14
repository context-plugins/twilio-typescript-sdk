import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV2InboundPhoneNumberReportSchema,
  type InsightsV2InboundPhoneNumberReport,
} from "./insights-v2-inbound-phone-number-report.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInboundPhoneNumbersReports = {
  reports?: InsightsV2InboundPhoneNumberReport[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInboundPhoneNumbersReportsProperties: s.Shape<ListInboundPhoneNumbersReports> = {
  reports: s.optional(s.array(s.lazy(() => insightsV2InboundPhoneNumberReportSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInboundPhoneNumbersReportsInternalSchema: Schema<ListInboundPhoneNumbersReports> =
  s.object<ListInboundPhoneNumbersReports>(listInboundPhoneNumbersReportsProperties, {
    additionalProperties: s.json(),
  });

export const listInboundPhoneNumbersReportsSchema: Schema<ListInboundPhoneNumbersReports> = s.lazySchema(() =>
  s.object<ListInboundPhoneNumbersReports>(
    {
      ...listInboundPhoneNumbersReportsProperties,
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

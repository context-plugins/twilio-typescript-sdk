import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV2OutboundPhoneNumberReportSchema,
  type InsightsV2OutboundPhoneNumberReport,
} from "./insights-v2-outbound-phone-number-report.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListOutboundPhoneNumbersReports = {
  reports?: InsightsV2OutboundPhoneNumberReport[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listOutboundPhoneNumbersReportsProperties: s.Shape<ListOutboundPhoneNumbersReports> = {
  reports: s.optional(s.array(s.lazy(() => insightsV2OutboundPhoneNumberReportSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listOutboundPhoneNumbersReportsInternalSchema: Schema<ListOutboundPhoneNumbersReports> =
  s.object<ListOutboundPhoneNumbersReports>(listOutboundPhoneNumbersReportsProperties, {
    additionalProperties: s.json(),
  });

export const listOutboundPhoneNumbersReportsSchema: Schema<ListOutboundPhoneNumbersReports> = s.lazySchema(
  () =>
    s.object<ListOutboundPhoneNumbersReports>(
      {
        ...listOutboundPhoneNumbersReportsProperties,
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

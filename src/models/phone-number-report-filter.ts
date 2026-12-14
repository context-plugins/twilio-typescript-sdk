import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberReportFilter = {
  /** The name of the filter */
  key?: string;
  /** List of supported filter values for the field name */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberReportFilterSchema: Schema<PhoneNumberReportFilter> =
  s.object<PhoneNumberReportFilter>(
    {
      key: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );

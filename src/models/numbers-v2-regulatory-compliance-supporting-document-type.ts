import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV2RegulatoryComplianceSupportingDocumentType = {
  /** The unique string that identifies the Supporting Document Type resource. */
  sid?: string | null;
  /** A human-readable description of the Supporting Document Type resource. */
  friendlyName?: string | null;
  /** The machine-readable description of the Supporting Document Type resource. */
  machineName?: string | null;
  /**
   * The required information for creating a Supporting Document. The required fields will change as
   * regulatory needs change and will differ for businesses and individuals.
   */
  fields?: unknown[] | null;
  /** The absolute URL of the Supporting Document Type resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV2RegulatoryComplianceSupportingDocumentTypeProperties: s.Shape<NumbersV2RegulatoryComplianceSupportingDocumentType> =
  {
    sid: s.optionalNullable(s.string()),
    friendlyName: s.optionalNullable(s.string()),
    machineName: s.optionalNullable(s.string()),
    fields: s.optionalNullable(s.array(s.unknown())),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      friendlyName: "friendly_name",
      machineName: "machine_name",
    },
  };

export const numbersV2RegulatoryComplianceSupportingDocumentTypeInternalSchema: Schema<NumbersV2RegulatoryComplianceSupportingDocumentType> =
  s.object<NumbersV2RegulatoryComplianceSupportingDocumentType>(
    numbersV2RegulatoryComplianceSupportingDocumentTypeProperties,
    { additionalProperties: s.json() },
  );

export const numbersV2RegulatoryComplianceSupportingDocumentTypeSchema: Schema<NumbersV2RegulatoryComplianceSupportingDocumentType> =
  s.lazySchema(() =>
    s.object<NumbersV2RegulatoryComplianceSupportingDocumentType>(
      {
        ...numbersV2RegulatoryComplianceSupportingDocumentTypeProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^OY[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

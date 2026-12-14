import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of Business. */
export const ComplianceTollfreeInquiryEnumBusinessType = {
  PrivateProfit: "PRIVATE_PROFIT",
  PublicProfit: "PUBLIC_PROFIT",
  NonProfit: "NON_PROFIT",
  SoleProprietor: "SOLE_PROPRIETOR",
  Government: "GOVERNMENT",
} as const;
export type ComplianceTollfreeInquiryEnumBusinessType =
  | (typeof ComplianceTollfreeInquiryEnumBusinessType)[keyof typeof ComplianceTollfreeInquiryEnumBusinessType]
  | (string & {});

export const complianceTollfreeInquiryEnumBusinessTypeSchema: EnumSchema<ComplianceTollfreeInquiryEnumBusinessType> =
  s.enumOf<ComplianceTollfreeInquiryEnumBusinessType>(ComplianceTollfreeInquiryEnumBusinessType);

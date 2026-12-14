import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ComplianceTollfreeInquiryEnumStatus = {
  PendingReview: "PENDING_REVIEW",
  InReview: "IN_REVIEW",
  TwilioApproved: "TWILIO_APPROVED",
  TwilioRejected: "TWILIO_REJECTED",
} as const;
export type ComplianceTollfreeInquiryEnumStatus =
  | (typeof ComplianceTollfreeInquiryEnumStatus)[keyof typeof ComplianceTollfreeInquiryEnumStatus]
  | (string & {});

export const complianceTollfreeInquiryEnumStatusSchema: EnumSchema<ComplianceTollfreeInquiryEnumStatus> =
  s.enumOf<ComplianceTollfreeInquiryEnumStatus>(ComplianceTollfreeInquiryEnumStatus);

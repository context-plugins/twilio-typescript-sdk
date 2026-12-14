import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The verification status of the Supporting Document resource. */
export const SupportingDocumentEnumStatusTwilioTrusthub = {
  Draft: "DRAFT",
  PendingReview: "PENDING_REVIEW",
  Rejected: "REJECTED",
  Approved: "APPROVED",
  Expired: "EXPIRED",
  ProvisionallyApproved: "PROVISIONALLY_APPROVED",
} as const;
export type SupportingDocumentEnumStatusTwilioTrusthub =
  | (typeof SupportingDocumentEnumStatusTwilioTrusthub)[keyof typeof SupportingDocumentEnumStatusTwilioTrusthub]
  | (string & {});

export const supportingDocumentEnumStatusTwilioTrusthubSchema: EnumSchema<SupportingDocumentEnumStatusTwilioTrusthub> =
  s.enumOf<SupportingDocumentEnumStatusTwilioTrusthub>(SupportingDocumentEnumStatusTwilioTrusthub);

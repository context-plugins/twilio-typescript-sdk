import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the Sender ID Registration Application */
export const StatusSenderIdRegistration = {
  Draft: "DRAFT",
  PendingReview: "PENDING_REVIEW",
  InReview: "IN_REVIEW",
  TwilioApproved: "TWILIO_APPROVED",
  TwilioRejected: "TWILIO_REJECTED",
} as const;
export type StatusSenderIdRegistration =
  | (typeof StatusSenderIdRegistration)[keyof typeof StatusSenderIdRegistration]
  | (string & {});

export const statusSenderIdRegistrationSchema: EnumSchema<StatusSenderIdRegistration> =
  s.enumOf<StatusSenderIdRegistration>(StatusSenderIdRegistration);

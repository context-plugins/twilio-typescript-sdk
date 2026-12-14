import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the hosted number order. Can be: `twilio-processing`, `received`,
 * `pending-verification`, `verified`, `pending-loa`, `carrier-processing`, `testing`, `completed`,
 * `failed`, or `action-required`.
 */
export const DependentOrderEnumStatus = {
  TwilioProcessing: "twilio-processing",
  Received: "received",
  PendingVerification: "pending-verification",
  Verified: "verified",
  PendingLoa: "pending-loa",
  CarrierProcessing: "carrier-processing",
  Testing: "testing",
  Completed: "completed",
  Failed: "failed",
  ActionRequired: "action-required",
} as const;
export type DependentOrderEnumStatus =
  | (typeof DependentOrderEnumStatus)[keyof typeof DependentOrderEnumStatus]
  | (string & {});

export const dependentOrderEnumStatusSchema: EnumSchema<DependentOrderEnumStatus> =
  s.enumOf<DependentOrderEnumStatus>(DependentOrderEnumStatus);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const VerificationAttemptEnumCallStatus = {
  Queued: "queued",
  InProgress: "in-progress",
  Completed: "completed",
  Busy: "busy",
  Failed: "failed",
  NoAnswer: "no-answer",
  Ringing: "ringing",
  Canceled: "canceled",
} as const;
export type VerificationAttemptEnumCallStatus =
  | (typeof VerificationAttemptEnumCallStatus)[keyof typeof VerificationAttemptEnumCallStatus]
  | (string & {});

export const verificationAttemptEnumCallStatusSchema: EnumSchema<VerificationAttemptEnumCallStatus> =
  s.enumOf<VerificationAttemptEnumCallStatus>(VerificationAttemptEnumCallStatus);

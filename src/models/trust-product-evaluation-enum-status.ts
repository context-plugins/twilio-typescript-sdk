import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compliance status of the Evaluation resource. */
export const TrustProductEvaluationEnumStatus = {
  Compliant: "compliant",
  Noncompliant: "noncompliant",
} as const;
export type TrustProductEvaluationEnumStatus =
  | (typeof TrustProductEvaluationEnumStatus)[keyof typeof TrustProductEvaluationEnumStatus]
  | (string & {});

export const trustProductEvaluationEnumStatusSchema: EnumSchema<TrustProductEvaluationEnumStatus> =
  s.enumOf<TrustProductEvaluationEnumStatus>(TrustProductEvaluationEnumStatus);

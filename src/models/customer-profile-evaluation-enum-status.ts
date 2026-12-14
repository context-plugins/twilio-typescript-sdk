import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compliance status of the Evaluation resource. */
export const CustomerProfileEvaluationEnumStatus = {
  Compliant: "compliant",
  Noncompliant: "noncompliant",
} as const;
export type CustomerProfileEvaluationEnumStatus =
  | (typeof CustomerProfileEvaluationEnumStatus)[keyof typeof CustomerProfileEvaluationEnumStatus]
  | (string & {});

export const customerProfileEvaluationEnumStatusSchema: EnumSchema<CustomerProfileEvaluationEnumStatus> =
  s.enumOf<CustomerProfileEvaluationEnumStatus>(CustomerProfileEvaluationEnumStatus);

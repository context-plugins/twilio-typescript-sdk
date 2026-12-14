import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of End User the regulation requires - can be `Individual` or `Business`. */
export const ComplianceRegistrationEnumEndUserType = {
  Individual: "Individual",
  Business: "Business",
} as const;
export type ComplianceRegistrationEnumEndUserType =
  | (typeof ComplianceRegistrationEnumEndUserType)[keyof typeof ComplianceRegistrationEnumEndUserType]
  | (string & {});

export const complianceRegistrationEnumEndUserTypeSchema: EnumSchema<ComplianceRegistrationEnumEndUserType> =
  s.enumOf<ComplianceRegistrationEnumEndUserType>(ComplianceRegistrationEnumEndUserType);

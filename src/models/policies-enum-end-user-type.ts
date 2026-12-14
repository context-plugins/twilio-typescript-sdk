import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PoliciesEnumEndUserType = {
  Individual: "individual",
  Business: "business",
} as const;
export type PoliciesEnumEndUserType =
  | (typeof PoliciesEnumEndUserType)[keyof typeof PoliciesEnumEndUserType]
  | (string & {});

export const policiesEnumEndUserTypeSchema: EnumSchema<PoliciesEnumEndUserType> =
  s.enumOf<PoliciesEnumEndUserType>(PoliciesEnumEndUserType);

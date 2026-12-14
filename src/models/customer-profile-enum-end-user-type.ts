import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CustomerProfileEnumEndUserType = {
  Individual: "individual",
  Business: "business",
} as const;
export type CustomerProfileEnumEndUserType =
  | (typeof CustomerProfileEnumEndUserType)[keyof typeof CustomerProfileEnumEndUserType]
  | (string & {});

export const customerProfileEnumEndUserTypeSchema: EnumSchema<CustomerProfileEnumEndUserType> =
  s.enumOf<CustomerProfileEnumEndUserType>(CustomerProfileEnumEndUserType);

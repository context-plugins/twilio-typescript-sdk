import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TrustProductEnumEndUserType = {
  Individual: "individual",
  Business: "business",
} as const;
export type TrustProductEnumEndUserType =
  | (typeof TrustProductEnumEndUserType)[keyof typeof TrustProductEnumEndUserType]
  | (string & {});

export const trustProductEnumEndUserTypeSchema: EnumSchema<TrustProductEnumEndUserType> =
  s.enumOf<TrustProductEnumEndUserType>(TrustProductEnumEndUserType);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Business information associated with the application. */
export type BusinessInformation = {
  /** The Compliance Profile SID for the customer-facing business profile. */
  customerFacingProfile: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessInformationSchema: Schema<BusinessInformation> = s.object<BusinessInformation>(
  {
    customerFacingProfile: s.string(),
    _keysMap: {
      customerFacingProfile: "customer_facing_profile",
    },
  },
  { additionalProperties: s.json() },
);

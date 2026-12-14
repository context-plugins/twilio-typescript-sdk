import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Business information associated with the application. */
export type BusinessInformationWithManagingCompanyProfile = {
  managingCompanyProfile?: string;
  customerFacingProfile?: string;
  businessWebsite?: string;
  einManagingCompanyProfile?: string;
  einCustomerFacingProfile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessInformationWithManagingCompanyProfileSchema: Schema<BusinessInformationWithManagingCompanyProfile> =
  s.object<BusinessInformationWithManagingCompanyProfile>(
    {
      managingCompanyProfile: s.optional(s.string()),
      customerFacingProfile: s.optional(s.string()),
      businessWebsite: s.optional(s.string()),
      einManagingCompanyProfile: s.optional(s.string()),
      einCustomerFacingProfile: s.optional(s.string()),
      _keysMap: {
        managingCompanyProfile: "managing_company_profile",
        customerFacingProfile: "customer_facing_profile",
        businessWebsite: "business_website",
        einManagingCompanyProfile: "ein_managing_company_profile",
        einCustomerFacingProfile: "ein_customer_facing_profile",
      },
    },
    { additionalProperties: s.json() },
  );

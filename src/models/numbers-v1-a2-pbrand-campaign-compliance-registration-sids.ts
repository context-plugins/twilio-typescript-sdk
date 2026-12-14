import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV1A2PBrandCampaignComplianceRegistrationSids = {
  /** Sid associated with campaign compliance registration */
  campaignComplianceRegistrationSid?: string | null;
  /** Sid associated with brand compliance registration */
  brandComplianceRegistrationSid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1A2PBrandCampaignComplianceRegistrationSidsProperties: s.Shape<NumbersV1A2PBrandCampaignComplianceRegistrationSids> =
  {
    campaignComplianceRegistrationSid: s.optionalNullable(s.string()),
    brandComplianceRegistrationSid: s.optionalNullable(s.string()),
  };

export const numbersV1A2PBrandCampaignComplianceRegistrationSidsInternalSchema: Schema<NumbersV1A2PBrandCampaignComplianceRegistrationSids> =
  s.object<NumbersV1A2PBrandCampaignComplianceRegistrationSids>(
    numbersV1A2PBrandCampaignComplianceRegistrationSidsProperties,
    { additionalProperties: s.json() },
  );

export const numbersV1A2PBrandCampaignComplianceRegistrationSidsSchema: Schema<NumbersV1A2PBrandCampaignComplianceRegistrationSids> =
  s.lazySchema(() =>
    s.object<NumbersV1A2PBrandCampaignComplianceRegistrationSids>(
      {
        ...numbersV1A2PBrandCampaignComplianceRegistrationSidsProperties,
        campaignComplianceRegistrationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
        brandComplianceRegistrationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

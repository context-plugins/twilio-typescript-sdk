import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Single A2P registration details response including brand and campaign identifiers */
export type NumbersV2A2PRegistrationDetailsFetch = {
  /**
   * Account Sid that the phone number belongs to in Twilio. This is only returned for phone numbers
   * that already exist in Twilio's inventory and belong to your account or sub account.
   */
  accountSid: string;
  /** Phone Number SID for the requested phone number resource */
  phoneNumberSid: string;
  phoneNumber: string;
  externalPhoneNumberStatus: string;
  /** Campaign Sid associated with the phone number */
  campaignSid?: string | null;
  /** Messaging Service Sid that the number is associated with */
  messagingServiceSid?: string | null;
  /** The identifier for a campaign in the registrar. Typically, this is the TCR Campaign Id. */
  externalCampaignId?: string | null;
  /** The date and time when the A2P registration details were last updated */
  lastUpdated?: Date | null;
  /** Sid associated with campaign's brand */
  brandRegistrationSid?: string | null;
  /** The external brand identifier (e.g., TCR Brand ID) */
  externalBrandId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV2A2PRegistrationDetailsFetchProperties: s.Shape<NumbersV2A2PRegistrationDetailsFetch> = {
  accountSid: s.string(),
  phoneNumberSid: s.string(),
  phoneNumber: s.string(),
  externalPhoneNumberStatus: s.string(),
  campaignSid: s.optionalNullable(s.string()),
  messagingServiceSid: s.optionalNullable(s.string()),
  externalCampaignId: s.optionalNullable(s.string()),
  lastUpdated: s.optionalNullable(s.dateTime()),
  brandRegistrationSid: s.optionalNullable(s.string()),
  externalBrandId: s.optionalNullable(s.string()),
};

export const numbersV2A2PRegistrationDetailsFetchInternalSchema: Schema<NumbersV2A2PRegistrationDetailsFetch> =
  s.object<NumbersV2A2PRegistrationDetailsFetch>(numbersV2A2PRegistrationDetailsFetchProperties, {
    additionalProperties: s.json(),
  });

export const numbersV2A2PRegistrationDetailsFetchSchema: Schema<NumbersV2A2PRegistrationDetailsFetch> =
  s.lazySchema(() =>
    s.object<NumbersV2A2PRegistrationDetailsFetch>(
      {
        ...numbersV2A2PRegistrationDetailsFetchProperties,
        accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        phoneNumberSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PN[0-9a-fA-F]{32}$")),
        campaignSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CM[0-9a-fA-F]{32}$")),
        ),
        messagingServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MG[0-9a-fA-F]{32}$")),
        ),
        brandRegistrationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BN[0-9a-f]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

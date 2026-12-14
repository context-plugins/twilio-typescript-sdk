import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { senderIdPurposeSchema, type SenderIdPurpose } from "./sender-id-purpose.js";

export type CreateSenderIdRegistration = {
  /** List of Iso countries */
  isoCountries?: string[];
  /** Whether registering on behalf of subsidiary */
  companySubsidiary: boolean;
  /** Business profile Bundle sid used for the application */
  businessProfileSid?: string;
  /**
   * Identity sid used for the application. It must be of IdentityType 'sender_id_customer_profile'
   */
  identitySid?: string;
  /** Address sid used for the application */
  addressSid?: string;
  /** Purpose for using Sender ID */
  purpose: SenderIdPurpose;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSenderIdRegistrationProperties: s.Shape<CreateSenderIdRegistration> = {
  isoCountries: s.optional(s.array(s.string())),
  companySubsidiary: s.boolean(),
  businessProfileSid: s.optional(s.string()),
  identitySid: s.optional(s.string()),
  addressSid: s.optional(s.string()),
  purpose: senderIdPurposeSchema,
  _keysMap: {
    isoCountries: "iso_countries",
    companySubsidiary: "company_subsidiary",
    businessProfileSid: "business_profile_sid",
    identitySid: "identity_sid",
    addressSid: "address_sid",
  },
};

export const createSenderIdRegistrationInternalSchema: Schema<CreateSenderIdRegistration> =
  s.object<CreateSenderIdRegistration>(createSenderIdRegistrationProperties, {
    additionalProperties: s.json(),
  });

export const createSenderIdRegistrationSchema: Schema<CreateSenderIdRegistration> = s.lazySchema(() =>
  s.object<CreateSenderIdRegistration>(
    {
      ...createSenderIdRegistrationProperties,
      isoCountries: s.optional(s.array(s.string().check(s.minLength(2), s.maxLength(2)))),
      businessProfileSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
      ),
      identitySid: s.optional(s.string().check(s.minLength(34), s.maxLength(34))),
      addressSid: s.optional(s.string().check(s.minLength(34), s.maxLength(34))),
    },
    { additionalProperties: s.json() },
  ),
);

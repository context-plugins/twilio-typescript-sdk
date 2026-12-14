import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1BrandRegistrationsBrandRegistrationOtp = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Brand
   * Registration resource.
   */
  accountSid?: string | null;
  /** The unique string to identify Brand Registration of Sole Proprietor Brand */
  brandRegistrationSid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1BrandRegistrationsBrandRegistrationOtpProperties: s.Shape<MessagingV1BrandRegistrationsBrandRegistrationOtp> =
  {
    accountSid: s.optionalNullable(s.string()),
    brandRegistrationSid: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      brandRegistrationSid: "brand_registration_sid",
    },
  };

export const messagingV1BrandRegistrationsBrandRegistrationOtpInternalSchema: Schema<MessagingV1BrandRegistrationsBrandRegistrationOtp> =
  s.object<MessagingV1BrandRegistrationsBrandRegistrationOtp>(
    messagingV1BrandRegistrationsBrandRegistrationOtpProperties,
    { additionalProperties: s.json() },
  );

export const messagingV1BrandRegistrationsBrandRegistrationOtpSchema: Schema<MessagingV1BrandRegistrationsBrandRegistrationOtp> =
  s.lazySchema(() =>
    s.object<MessagingV1BrandRegistrationsBrandRegistrationOtp>(
      {
        ...messagingV1BrandRegistrationsBrandRegistrationOtpProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        brandRegistrationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BN[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

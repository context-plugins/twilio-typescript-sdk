import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  brandVettingEnumVettingProviderSchema,
  type BrandVettingEnumVettingProvider,
} from "./brand-vetting-enum-vetting-provider.js";

export type MessagingV1BrandRegistrationsBrandVetting = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the vetting
   * record.
   */
  accountSid?: string | null;
  /** The unique string to identify Brand Registration. */
  brandSid?: string | null;
  /** The Twilio SID of the third-party vetting record. */
  brandVettingSid?: string | null;
  /**
   * The date and time in GMT when the resource was last updated specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /** The unique identifier of the vetting from the third-party provider. */
  vettingId?: string | null;
  /**
   * The type of vetting that has been conducted. One of “STANDARD” (Aegis) or “POLITICAL” (Campaign
   * Verify).
   */
  vettingClass?: string | null;
  /** The status of the import vetting attempt. One of “PENDING,” “SUCCESS,” or “FAILED”. */
  vettingStatus?: string | null;
  /**
   * The third-party provider that has conducted the vetting. One of “CampaignVerify” (Campaign
   * Verify tokens) or “AEGIS” (Secondary Vetting).
   */
  vettingProvider?: BrandVettingEnumVettingProvider;
  /** The absolute URL of the Brand Vetting resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1BrandRegistrationsBrandVettingProperties: s.Shape<MessagingV1BrandRegistrationsBrandVetting> =
  {
    accountSid: s.optionalNullable(s.string()),
    brandSid: s.optionalNullable(s.string()),
    brandVettingSid: s.optionalNullable(s.string()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    dateCreated: s.optionalNullable(s.dateTime()),
    vettingId: s.optionalNullable(s.string()),
    vettingClass: s.optionalNullable(s.string()),
    vettingStatus: s.optionalNullable(s.string()),
    vettingProvider: s.optional(s.lazy(() => brandVettingEnumVettingProviderSchema)),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      brandSid: "brand_sid",
      brandVettingSid: "brand_vetting_sid",
      dateUpdated: "date_updated",
      dateCreated: "date_created",
      vettingId: "vetting_id",
      vettingClass: "vetting_class",
      vettingStatus: "vetting_status",
      vettingProvider: "vetting_provider",
    },
  };

export const messagingV1BrandRegistrationsBrandVettingInternalSchema: Schema<MessagingV1BrandRegistrationsBrandVetting> =
  s.object<MessagingV1BrandRegistrationsBrandVetting>(messagingV1BrandRegistrationsBrandVettingProperties, {
    additionalProperties: s.json(),
  });

export const messagingV1BrandRegistrationsBrandVettingSchema: Schema<MessagingV1BrandRegistrationsBrandVetting> =
  s.lazySchema(() =>
    s.object<MessagingV1BrandRegistrationsBrandVetting>(
      {
        ...messagingV1BrandRegistrationsBrandVettingProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        brandSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BN[0-9a-fA-F]{32}$")),
        ),
        brandVettingSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^VT[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

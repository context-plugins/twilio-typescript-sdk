import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  smsFallbackMethodApiV2010AccountShortCodeSchema,
  type SmsFallbackMethodApiV2010AccountShortCode,
} from "./sms-fallback-method-api-v2010-account-short-code.js";
import {
  smsMethodApiV2010AccountShortCodeSchema,
  type SmsMethodApiV2010AccountShortCode,
} from "./sms-method-api-v2010-account-short-code.js";

export type ApiV2010AccountShortCode = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created this
   * ShortCode resource.
   */
  accountSid?: string | null;
  /**
   * The API version used to start a new TwiML session when an SMS message is sent to this short
   * code.
   */
  apiVersion?: string | null;
  /**
   * The date and time in GMT that this resource was created specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateCreated?: string | null;
  /**
   * The date and time in GMT that this resource was last updated, specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: string | null;
  /**
   * A string that you assigned to describe this resource. By default, the `FriendlyName` is the
   * short code.
   */
  friendlyName?: string | null;
  /** The short code. e.g., 894546. */
  shortCode?: string | null;
  /** The unique string that that we created to identify this ShortCode resource. */
  sid?: string | null;
  /** The HTTP method we use to call the `sms_fallback_url`. Can be: `GET` or `POST`. */
  smsFallbackMethod?: SmsFallbackMethodApiV2010AccountShortCode | null;
  /**
   * The URL that we call if an error occurs while retrieving or executing the TwiML from `sms_url`.
   */
  smsFallbackUrl?: string | null;
  /** The HTTP method we use to call the `sms_url`. Can be: `GET` or `POST`. */
  smsMethod?: SmsMethodApiV2010AccountShortCode | null;
  /** The URL we call when receiving an incoming SMS message to this short code. */
  smsUrl?: string | null;
  /** The URI of this resource, relative to `https://api.twilio.com`. */
  uri?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountShortCodeProperties: s.Shape<ApiV2010AccountShortCode> = {
  accountSid: s.optionalNullable(s.string()),
  apiVersion: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.string()),
  dateUpdated: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  shortCode: s.optionalNullable(s.string()),
  sid: s.optionalNullable(s.string()),
  smsFallbackMethod: s.optionalNullable(s.lazy(() => smsFallbackMethodApiV2010AccountShortCodeSchema)),
  smsFallbackUrl: s.optionalNullable(s.string()),
  smsMethod: s.optionalNullable(s.lazy(() => smsMethodApiV2010AccountShortCodeSchema)),
  smsUrl: s.optionalNullable(s.string()),
  uri: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    apiVersion: "api_version",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    friendlyName: "friendly_name",
    shortCode: "short_code",
    smsFallbackMethod: "sms_fallback_method",
    smsFallbackUrl: "sms_fallback_url",
    smsMethod: "sms_method",
    smsUrl: "sms_url",
  },
};

export const apiV2010AccountShortCodeInternalSchema: Schema<ApiV2010AccountShortCode> =
  s.object<ApiV2010AccountShortCode>(apiV2010AccountShortCodeProperties, { additionalProperties: s.json() });

export const apiV2010AccountShortCodeSchema: Schema<ApiV2010AccountShortCode> = s.lazySchema(() =>
  s.object<ApiV2010AccountShortCode>(
    {
      ...apiV2010AccountShortCodeProperties,
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SC[0-9a-fA-F]{32}$")),
      ),
      smsFallbackUrl: s.optionalNullable(s.string().check(s.url())),
      smsUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

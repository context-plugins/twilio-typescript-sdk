import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capabilitiesVariantPbfouhSchema,
  type CapabilitiesVariantPbfouh,
} from "./capabilities-variant-pbfouh.js";
import {
  incomingPhoneNumberTollFreeEnumAddressRequirementSchema,
  type IncomingPhoneNumberTollFreeEnumAddressRequirement,
} from "./incoming-phone-number-toll-free-enum-address-requirement.js";
import {
  incomingPhoneNumberTollFreeEnumEmergencyAddressStatusSchema,
  type IncomingPhoneNumberTollFreeEnumEmergencyAddressStatus,
} from "./incoming-phone-number-toll-free-enum-emergency-address-status.js";
import {
  incomingPhoneNumberTollFreeEnumEmergencyStatusSchema,
  type IncomingPhoneNumberTollFreeEnumEmergencyStatus,
} from "./incoming-phone-number-toll-free-enum-emergency-status.js";
import {
  incomingPhoneNumberTollFreeEnumVoiceReceiveModeSchema,
  type IncomingPhoneNumberTollFreeEnumVoiceReceiveMode,
} from "./incoming-phone-number-toll-free-enum-voice-receive-mode.js";
import { smsFallbackMethodSchema, type SmsFallbackMethod } from "./sms-fallback-method.js";
import { smsMethodSchema, type SmsMethod } from "./sms-method.js";
import { statusCallbackMethodSchema, type StatusCallbackMethod } from "./status-callback-method.js";
import { voiceFallbackMethodSchema, type VoiceFallbackMethod } from "./voice-fallback-method.js";
import { voiceMethodSchema, type VoiceMethod } from "./voice-method.js";

export type ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * resource.
   */
  accountSid?: string | null;
  /** The SID of the Address resource associated with the phone number. */
  addressSid?: string | null;
  /**
   * Whether the phone number requires an [Address](https://www.twilio.com/docs/usage/api/address)
   * registered with Twilio. Can be: `none`, `any`, `local`, or `foreign`.
   */
  addressRequirements?: IncomingPhoneNumberTollFreeEnumAddressRequirement;
  /** The API version used to start a new TwiML session. */
  apiVersion?: string | null;
  /** Whether the phone number is new to the Twilio platform. Can be: `true` or `false`. */
  beta?: boolean | null;
  /**
   * The set of Boolean properties that indicate whether a phone number can receive calls or
   * messages. Capabilities are `Voice`, `SMS`, and `MMS` and each capability can be: `true` or
   * `false`.
   */
  capabilities?: CapabilitiesVariantPbfouh | null;
  /**
   * The date and time in GMT that the resource was created specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateCreated?: string | null;
  /**
   * The date and time in GMT that the resource was last updated specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
  /**
   * The SID of the Identity resource that we associate with the phone number. Some regions require
   * an Identity to meet local regulations.
   */
  identitySid?: string | null;
  /**
   * The phone number in [E.164](https://www.twilio.com/docs/glossary/what-e164) format, which
   * consists of a + followed by the country code and subscriber number.
   */
  phoneNumber?: string | null;
  /**
   * The phone number's origin. `twilio` identifies Twilio-owned phone numbers and `hosted`
   * identifies hosted phone numbers.
   */
  origin?: string | null;
  /** The unique string that that we created to identify the resource. */
  sid?: string | null;
  /**
   * The SID of the application that handles SMS messages sent to the phone number. If an
   * `sms_application_sid` is present, we ignore all `sms_*_url` values and use those of the
   * application.
   */
  smsApplicationSid?: string | null;
  /** The HTTP method we use to call `sms_fallback_url`. Can be: `GET` or `POST`. */
  smsFallbackMethod?: SmsFallbackMethod | null;
  /**
   * The URL that we call when an error occurs while retrieving or executing the TwiML from
   * `sms_url`.
   */
  smsFallbackUrl?: string | null;
  /** The HTTP method we use to call `sms_url`. Can be: `GET` or `POST`. */
  smsMethod?: SmsMethod | null;
  /** The URL we call when the phone number receives an incoming SMS message. */
  smsUrl?: string | null;
  /**
   * The URL we call using the `status_callback_method` to send status information to your
   * application.
   */
  statusCallback?: string | null;
  /** The HTTP method we use to call `status_callback`. Can be: `GET` or `POST`. */
  statusCallbackMethod?: StatusCallbackMethod | null;
  /**
   * The SID of the Trunk that handles calls to the phone number. If a `trunk_sid` is present, we
   * ignore all of the voice urls and voice applications and use those set on the Trunk. Setting a
   * `trunk_sid` will automatically delete your `voice_application_sid` and vice versa.
   */
  trunkSid?: string | null;
  /** The URI of the resource, relative to `https://api.twilio.com`. */
  uri?: string | null;
  voiceReceiveMode?: IncomingPhoneNumberTollFreeEnumVoiceReceiveMode;
  /**
   * The SID of the application that handles calls to the phone number. If a `voice_application_sid`
   * is present, we ignore all of the voice urls and use those set on the application. Setting a
   * `voice_application_sid` will automatically delete your `trunk_sid` and vice versa.
   */
  voiceApplicationSid?: string | null;
  /**
   * Whether we look up the caller's caller-ID name from the CNAM database ($0.01 per look up). Can
   * be: `true` or `false`.
   */
  voiceCallerIdLookup?: boolean | null;
  /** The HTTP method we use to call `voice_fallback_url`. Can be: `GET` or `POST`. */
  voiceFallbackMethod?: VoiceFallbackMethod | null;
  /**
   * The URL that we call when an error occurs retrieving or executing the TwiML requested by `url`.
   */
  voiceFallbackUrl?: string | null;
  /** The HTTP method we use to call `voice_url`. Can be: `GET` or `POST`. */
  voiceMethod?: VoiceMethod | null;
  /**
   * The URL we call when the phone number receives a call. The `voice_url` will not be used if a
   * `voice_application_sid` or a `trunk_sid` is set.
   */
  voiceUrl?: string | null;
  /**
   * The parameter displays if emergency calling is enabled for this number. Active numbers may
   * place emergency calls by dialing valid emergency numbers for the country.
   */
  emergencyStatus?: IncomingPhoneNumberTollFreeEnumEmergencyStatus;
  /**
   * The SID of the emergency address configuration that we use for emergency calling from this
   * phone number.
   */
  emergencyAddressSid?: string | null;
  /**
   * The status of address registration with emergency services. A registered emergency address will
   * be used during handling of emergency calls from this number.
   */
  emergencyAddressStatus?: IncomingPhoneNumberTollFreeEnumEmergencyAddressStatus;
  /**
   * The SID of the Bundle resource that you associate with the phone number. Some regions require a
   * Bundle to meet local Regulations.
   */
  bundleSid?: string | null;
  status?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeProperties: s.Shape<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree> =
  {
    accountSid: s.optionalNullable(s.string()),
    addressSid: s.optionalNullable(s.string()),
    addressRequirements: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumAddressRequirementSchema)),
    apiVersion: s.optionalNullable(s.string()),
    beta: s.optionalNullable(s.boolean()),
    capabilities: s.optionalNullable(s.lazy(() => capabilitiesVariantPbfouhSchema)),
    dateCreated: s.optionalNullable(s.string()),
    dateUpdated: s.optionalNullable(s.string()),
    friendlyName: s.optionalNullable(s.string()),
    identitySid: s.optionalNullable(s.string()),
    phoneNumber: s.optionalNullable(s.string()),
    origin: s.optionalNullable(s.string()),
    sid: s.optionalNullable(s.string()),
    smsApplicationSid: s.optionalNullable(s.string()),
    smsFallbackMethod: s.optionalNullable(s.lazy(() => smsFallbackMethodSchema)),
    smsFallbackUrl: s.optionalNullable(s.string()),
    smsMethod: s.optionalNullable(s.lazy(() => smsMethodSchema)),
    smsUrl: s.optionalNullable(s.string()),
    statusCallback: s.optionalNullable(s.string()),
    statusCallbackMethod: s.optionalNullable(s.lazy(() => statusCallbackMethodSchema)),
    trunkSid: s.optionalNullable(s.string()),
    uri: s.optionalNullable(s.string()),
    voiceReceiveMode: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumVoiceReceiveModeSchema)),
    voiceApplicationSid: s.optionalNullable(s.string()),
    voiceCallerIdLookup: s.optionalNullable(s.boolean()),
    voiceFallbackMethod: s.optionalNullable(s.lazy(() => voiceFallbackMethodSchema)),
    voiceFallbackUrl: s.optionalNullable(s.string()),
    voiceMethod: s.optionalNullable(s.lazy(() => voiceMethodSchema)),
    voiceUrl: s.optionalNullable(s.string()),
    emergencyStatus: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumEmergencyStatusSchema)),
    emergencyAddressSid: s.optionalNullable(s.string()),
    emergencyAddressStatus: s.optional(
      s.lazy(() => incomingPhoneNumberTollFreeEnumEmergencyAddressStatusSchema),
    ),
    bundleSid: s.optionalNullable(s.string()),
    status: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      addressSid: "address_sid",
      addressRequirements: "address_requirements",
      apiVersion: "api_version",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
      friendlyName: "friendly_name",
      identitySid: "identity_sid",
      phoneNumber: "phone_number",
      smsApplicationSid: "sms_application_sid",
      smsFallbackMethod: "sms_fallback_method",
      smsFallbackUrl: "sms_fallback_url",
      smsMethod: "sms_method",
      smsUrl: "sms_url",
      statusCallback: "status_callback",
      statusCallbackMethod: "status_callback_method",
      trunkSid: "trunk_sid",
      voiceReceiveMode: "voice_receive_mode",
      voiceApplicationSid: "voice_application_sid",
      voiceCallerIdLookup: "voice_caller_id_lookup",
      voiceFallbackMethod: "voice_fallback_method",
      voiceFallbackUrl: "voice_fallback_url",
      voiceMethod: "voice_method",
      voiceUrl: "voice_url",
      emergencyStatus: "emergency_status",
      emergencyAddressSid: "emergency_address_sid",
      emergencyAddressStatus: "emergency_address_status",
      bundleSid: "bundle_sid",
    },
  };

export const apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeInternalSchema: Schema<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree> =
  s.object<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree>(
    apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeProperties,
    { additionalProperties: s.json() },
  );

export const apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeSchema: Schema<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree> =
  s.lazySchema(() =>
    s.object<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree>(
      {
        ...apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        addressSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AD[0-9a-fA-F]{32}$")),
        ),
        identitySid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RI[0-9a-fA-F]{32}$")),
        ),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PN[0-9a-fA-F]{32}$")),
        ),
        smsApplicationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AP[0-9a-fA-F]{32}$")),
        ),
        smsFallbackUrl: s.optionalNullable(s.string().check(s.url())),
        smsUrl: s.optionalNullable(s.string().check(s.url())),
        statusCallback: s.optionalNullable(s.string().check(s.url())),
        trunkSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^TK[0-9a-fA-F]{32}$")),
        ),
        voiceApplicationSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AP[0-9a-fA-F]{32}$")),
        ),
        voiceFallbackUrl: s.optionalNullable(s.string().check(s.url())),
        voiceUrl: s.optionalNullable(s.string().check(s.url())),
        emergencyAddressSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AD[0-9a-fA-F]{32}$")),
        ),
        bundleSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

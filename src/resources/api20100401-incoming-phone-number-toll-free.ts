import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeInternalSchema,
  type ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree,
} from "../models/api-v2010-account-incoming-phone-number-incoming-phone-number-toll-free.js";
import {
  incomingPhoneNumberTollFreeEnumEmergencyStatusSchema,
  type IncomingPhoneNumberTollFreeEnumEmergencyStatus,
} from "../models/incoming-phone-number-toll-free-enum-emergency-status.js";
import {
  incomingPhoneNumberTollFreeEnumVoiceReceiveModeSchema,
  type IncomingPhoneNumberTollFreeEnumVoiceReceiveMode,
} from "../models/incoming-phone-number-toll-free-enum-voice-receive-mode.js";
import {
  listIncomingPhoneNumberTollFreeResponseInternalSchema,
  type ListIncomingPhoneNumberTollFreeResponse,
} from "../models/list-incoming-phone-number-toll-free-response.js";
import {
  smsFallbackMethodVariantUfzvvcSchema,
  type SmsFallbackMethodVariantUfzvvc,
} from "../models/sms-fallback-method-variant-ufzvvc.js";
import {
  smsMethodVariantEemfnwSchema,
  type SmsMethodVariantEemfnw,
} from "../models/sms-method-variant-eemfnw.js";
import {
  statusCallbackMethodVariantSsrqoeSchema,
  type StatusCallbackMethodVariantSsrqoe,
} from "../models/status-callback-method-variant-ssrqoe.js";
import {
  voiceFallbackMethodVariantVdnibmSchema,
  type VoiceFallbackMethodVariantVdnibm,
} from "../models/voice-fallback-method-variant-vdnibm.js";
import {
  voiceMethodVariantUymmjmSchema,
  type VoiceMethodVariantUymmjm,
} from "../models/voice-method-variant-uymmjm.js";
import type { Servers } from "../servers.js";

export class Api20100401IncomingPhoneNumberTollFree {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Incoming toll free phone numbers on a Twilio account/project
   *
   * @returns Created
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIncomingPhoneNumberTollFree(
    request: Api20100401IncomingPhoneNumberTollFree.CreateIncomingPhoneNumberTollFreeRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFree, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "AccountSid", value: request.accountSid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "PhoneNumber", value: request.phoneNumber, schema: s.string() },
            { name: "ApiVersion", value: request.apiVersion, schema: s.optional(s.string()) },
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            { name: "SmsApplicationSid", value: request.smsApplicationSid, schema: s.optional(s.string()) },
            {
              name: "SmsFallbackMethod",
              value: request.smsFallbackMethod,
              schema: s.optional(s.lazy(() => smsFallbackMethodVariantUfzvvcSchema)),
            },
            { name: "SmsFallbackUrl", value: request.smsFallbackUrl, schema: s.optional(s.string()) },
            {
              name: "SmsMethod",
              value: request.smsMethod,
              schema: s.optional(s.lazy(() => smsMethodVariantEemfnwSchema)),
            },
            { name: "SmsUrl", value: request.smsUrl, schema: s.optional(s.string()) },
            { name: "StatusCallback", value: request.statusCallback, schema: s.optional(s.string()) },
            {
              name: "StatusCallbackMethod",
              value: request.statusCallbackMethod,
              schema: s.optional(s.lazy(() => statusCallbackMethodVariantSsrqoeSchema)),
            },
            {
              name: "VoiceApplicationSid",
              value: request.voiceApplicationSid,
              schema: s.optional(s.string()),
            },
            {
              name: "VoiceCallerIdLookup",
              value: request.voiceCallerIdLookup,
              schema: s.optional(s.boolean()),
            },
            {
              name: "VoiceFallbackMethod",
              value: request.voiceFallbackMethod,
              schema: s.optional(s.lazy(() => voiceFallbackMethodVariantVdnibmSchema)),
            },
            { name: "VoiceFallbackUrl", value: request.voiceFallbackUrl, schema: s.optional(s.string()) },
            {
              name: "VoiceMethod",
              value: request.voiceMethod,
              schema: s.optional(s.lazy(() => voiceMethodVariantUymmjmSchema)),
            },
            { name: "VoiceUrl", value: request.voiceUrl, schema: s.optional(s.string()) },
            { name: "IdentitySid", value: request.identitySid, schema: s.optional(s.string()) },
            { name: "AddressSid", value: request.addressSid, schema: s.optional(s.string()) },
            {
              name: "EmergencyStatus",
              value: request.emergencyStatus,
              schema: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumEmergencyStatusSchema)),
            },
            {
              name: "EmergencyAddressSid",
              value: request.emergencyAddressSid,
              schema: s.optional(s.string()),
            },
            { name: "TrunkSid", value: request.trunkSid, schema: s.optional(s.string()) },
            {
              name: "VoiceReceiveMode",
              value: request.voiceReceiveMode,
              schema: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumVoiceReceiveModeSchema)),
            },
            { name: "BundleSid", value: request.bundleSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: {
          kind: "json",
          schema: apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberTollFreeInternalSchema,
        },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Incoming toll free phone numbers on a Twilio account/project
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIncomingPhoneNumberTollFree(
    request: Api20100401IncomingPhoneNumberTollFree.ListIncomingPhoneNumberTollFreeRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIncomingPhoneNumberTollFreeResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "AccountSid", value: request.accountSid, schema: s.string() }],
        query: [
          { name: "Beta", value: request.beta, schema: s.optional(s.boolean()) },
          { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
          { name: "PhoneNumber", value: request.phoneNumber, schema: s.optional(s.string()) },
          { name: "Origin", value: request.origin, schema: s.optional(s.string()) },
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIncomingPhoneNumberTollFreeResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Api20100401IncomingPhoneNumberTollFree {
  export type CreateIncomingPhoneNumberTollFreeRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the
     * resource.
     */
    accountSid: string;
    /**
     * The phone number to purchase specified in
     * [E.164](https://www.twilio.com/docs/glossary/what-e164) format. E.164 phone numbers consist
     * of a + followed by the country code and subscriber number without punctuation characters. For
     * example, +14155551234.
     */
    phoneNumber: string;
    /**
     * The API version to use for incoming calls made to the new phone number. The default is
     * `2010-04-01`.
     */
    apiVersion?: string;
    /**
     * A descriptive string that you created to describe the new phone number. It can be up to 64
     * characters long. By default, this is a formatted version of the phone number.
     */
    friendlyName?: string;
    /**
     * The SID of the application that should handle SMS messages sent to the new phone number. If
     * an `sms_application_sid` is present, we ignore all `sms_*_url` values and use those of the
     * application.
     */
    smsApplicationSid?: string;
    /**
     * The HTTP method that we should use to call `sms_fallback_url`. Can be: `GET` or `POST` and
     * defaults to `POST`.
     */
    smsFallbackMethod?: SmsFallbackMethodVariantUfzvvc;
    /**
     * The URL that we should call when an error occurs while requesting or executing the TwiML
     * defined by `sms_url`.
     */
    smsFallbackUrl?: string;
    /**
     * The HTTP method that we should use to call `sms_url`. Can be: `GET` or `POST` and defaults to
     * `POST`.
     */
    smsMethod?: SmsMethodVariantEemfnw;
    /** The URL we should call when the new phone number receives an incoming SMS message. */
    smsUrl?: string;
    /**
     * The URL we should call using the `status_callback_method` to send status information to your
     * application.
     */
    statusCallback?: string;
    /**
     * The HTTP method we should use to call `status_callback`. Can be: `GET` or `POST` and defaults
     * to `POST`.
     */
    statusCallbackMethod?: StatusCallbackMethodVariantSsrqoe;
    /**
     * The SID of the application we should use to handle calls to the new phone number. If a
     * `voice_application_sid` is present, we ignore all of the voice urls and use those set on the
     * application. Setting a `voice_application_sid` will automatically delete your `trunk_sid` and
     * vice versa.
     */
    voiceApplicationSid?: string;
    /**
     * Whether to lookup the caller's name from the CNAM database and post it to your app. Can be:
     * `true` or `false` and defaults to `false`.
     */
    voiceCallerIdLookup?: boolean;
    /**
     * The HTTP method that we should use to call `voice_fallback_url`. Can be: `GET` or `POST` and
     * defaults to `POST`.
     */
    voiceFallbackMethod?: VoiceFallbackMethodVariantVdnibm;
    /**
     * The URL that we should call when an error occurs retrieving or executing the TwiML requested
     * by `url`.
     */
    voiceFallbackUrl?: string;
    /**
     * The HTTP method that we should use to call `voice_url`. Can be: `GET` or `POST` and defaults
     * to `POST`.
     */
    voiceMethod?: VoiceMethodVariantUymmjm;
    /**
     * The URL that we should call to answer a call to the new phone number. The `voice_url` will
     * not be called if a `voice_application_sid` or a `trunk_sid` is set.
     */
    voiceUrl?: string;
    /**
     * The SID of the Identity resource that we should associate with the new phone number. Some
     * regions require an Identity to meet local regulations.
     */
    identitySid?: string;
    /**
     * The SID of the Address resource we should associate with the new phone number. Some regions
     * require addresses to meet local regulations.
     */
    addressSid?: string;
    /**
     * The parameter displays if emergency calling is enabled for this number. Active numbers may
     * place emergency calls by dialing valid emergency numbers for the country.
     */
    emergencyStatus?: IncomingPhoneNumberTollFreeEnumEmergencyStatus;
    /**
     * The SID of the emergency address configuration to use for emergency calling from the new
     * phone number.
     */
    emergencyAddressSid?: string;
    /**
     * The SID of the Trunk we should use to handle calls to the new phone number. If a `trunk_sid`
     * is present, we ignore all of the voice urls and voice applications and use only those set on
     * the Trunk. Setting a `trunk_sid` will automatically delete your `voice_application_sid` and
     * vice versa.
     */
    trunkSid?: string;
    voiceReceiveMode?: IncomingPhoneNumberTollFreeEnumVoiceReceiveMode;
    /**
     * The SID of the Bundle resource that you associate with the phone number. Some regions require
     * a Bundle to meet local Regulations.
     */
    bundleSid?: string;
  };

  export const createIncomingPhoneNumberTollFreeRequestSchema: Schema<CreateIncomingPhoneNumberTollFreeRequest> =
    s.lazySchema(() =>
      s.object<CreateIncomingPhoneNumberTollFreeRequest>({
        accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        phoneNumber: s.string(),
        apiVersion: s.optional(s.string()),
        friendlyName: s.optional(s.string()),
        smsApplicationSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AP[0-9a-fA-F]{32}$")),
        ),
        smsFallbackMethod: s.optional(s.lazy(() => smsFallbackMethodVariantUfzvvcSchema)),
        smsFallbackUrl: s.optional(s.string().check(s.url())),
        smsMethod: s.optional(s.lazy(() => smsMethodVariantEemfnwSchema)),
        smsUrl: s.optional(s.string().check(s.url())),
        statusCallback: s.optional(s.string().check(s.url())),
        statusCallbackMethod: s.optional(s.lazy(() => statusCallbackMethodVariantSsrqoeSchema)),
        voiceApplicationSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AP[0-9a-fA-F]{32}$")),
        ),
        voiceCallerIdLookup: s.optional(s.boolean()),
        voiceFallbackMethod: s.optional(s.lazy(() => voiceFallbackMethodVariantVdnibmSchema)),
        voiceFallbackUrl: s.optional(s.string().check(s.url())),
        voiceMethod: s.optional(s.lazy(() => voiceMethodVariantUymmjmSchema)),
        voiceUrl: s.optional(s.string().check(s.url())),
        identitySid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RI[0-9a-fA-F]{32}$")),
        ),
        addressSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AD[0-9a-fA-F]{32}$")),
        ),
        emergencyStatus: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumEmergencyStatusSchema)),
        emergencyAddressSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AD[0-9a-fA-F]{32}$")),
        ),
        trunkSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^TK[0-9a-fA-F]{32}$")),
        ),
        voiceReceiveMode: s.optional(s.lazy(() => incomingPhoneNumberTollFreeEnumVoiceReceiveModeSchema)),
        bundleSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
      }),
    );

  export type ListIncomingPhoneNumberTollFreeRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
     * resources to read.
     */
    accountSid: string;
    /**
     * Whether to include phone numbers new to the Twilio platform. Can be: `true` or `false` and
     * the default is `true`.
     */
    beta?: boolean;
    /** A string that identifies the resources to read. */
    friendlyName?: string;
    /**
     * The phone numbers of the IncomingPhoneNumber resources to read. You can specify partial
     * numbers and use '*' as a wildcard for any digit.
     */
    phoneNumber?: string;
    /**
     * Whether to include phone numbers based on their origin. Can be: `twilio` or `hosted`. By
     * default, phone numbers of all origin are included.
     */
    origin?: string;
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listIncomingPhoneNumberTollFreeRequestSchema: Schema<ListIncomingPhoneNumberTollFreeRequest> =
    s.lazySchema(() =>
      s.object<ListIncomingPhoneNumberTollFreeRequest>({
        accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        beta: s.optional(s.boolean()),
        friendlyName: s.optional(s.string()),
        phoneNumber: s.optional(s.string()),
        origin: s.optional(s.string()),
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
        page: s.optional(s.int().check(s.gte(0))),
        pageToken: s.optional(s.string()),
      }),
    );
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipDomainInternalSchema,
  type ApiV2010AccountSipSipDomain,
} from "../models/api-v2010-account-sip-sip-domain.js";
import {
  listSipDomainResponseInternalSchema,
  type ListSipDomainResponse,
} from "../models/list-sip-domain-response.js";
import {
  voiceFallbackMethodVariantSsuqwcSchema,
  type VoiceFallbackMethodVariantSsuqwc,
} from "../models/voice-fallback-method-variant-ssuqwc.js";
import {
  voiceMethodUpdateSipDomainSchema,
  type VoiceMethodUpdateSipDomain,
} from "../models/voice-method-update-sip-domain.js";
import {
  voiceMethodVariantVtdubxSchema,
  type VoiceMethodVariantVtdubx,
} from "../models/voice-method-variant-vtdubx.js";
import {
  voiceStatusCallbackMethodVariantQqkszqSchema,
  type VoiceStatusCallbackMethodVariantQqkszq,
} from "../models/voice-status-callback-method-variant-qqkszq.js";
import type { Servers } from "../servers.js";

export class Api20100401Domain {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a new Domain
   *
   * @remarks
   * Create a new Domain
   *
   * @returns Created
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSipDomain(
    request: Api20100401Domain.CreateSipDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV2010AccountSipSipDomain, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "AccountSid", value: request.accountSid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "DomainName", value: request.domainName, schema: s.string() },
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            { name: "VoiceUrl", value: request.voiceUrl, schema: s.optional(s.string()) },
            {
              name: "VoiceMethod",
              value: request.voiceMethod,
              schema: s.optional(s.lazy(() => voiceMethodVariantVtdubxSchema)),
            },
            { name: "VoiceFallbackUrl", value: request.voiceFallbackUrl, schema: s.optional(s.string()) },
            {
              name: "VoiceFallbackMethod",
              value: request.voiceFallbackMethod,
              schema: s.optional(s.lazy(() => voiceFallbackMethodVariantSsuqwcSchema)),
            },
            {
              name: "VoiceStatusCallbackUrl",
              value: request.voiceStatusCallbackUrl,
              schema: s.optional(s.string()),
            },
            {
              name: "VoiceStatusCallbackMethod",
              value: request.voiceStatusCallbackMethod,
              schema: s.optional(s.lazy(() => voiceStatusCallbackMethodVariantQqkszqSchema)),
            },
            { name: "SipRegistration", value: request.sipRegistration, schema: s.optional(s.boolean()) },
            {
              name: "EmergencyCallingEnabled",
              value: request.emergencyCallingEnabled,
              schema: s.optional(s.boolean()),
            },
            { name: "Secure", value: request.secure, schema: s.optional(s.boolean()) },
            { name: "ByocTrunkSid", value: request.byocTrunkSid, schema: s.optional(s.string()) },
            { name: "EmergencyCallerSid", value: request.emergencyCallerSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: apiV2010AccountSipSipDomainInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete an instance of a Domain
   *
   * @remarks
   * Delete an instance of a Domain
   *
   * @returns The resource was deleted successfully.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSipDomain(
    request: Api20100401Domain.DeleteSipDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "AccountSid", value: request.accountSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Fetch an instance of a Domain
   *
   * @remarks
   * Fetch an instance of a Domain
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchSipDomain(
    request: Api20100401Domain.FetchSipDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV2010AccountSipSipDomain, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "AccountSid", value: request.accountSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV2010AccountSipSipDomainInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of domains belonging to the account used to make the request
   *
   * @remarks
   * Retrieve a list of domains belonging to the account used to make the request
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSipDomain(
    request: Api20100401Domain.ListSipDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSipDomainResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "AccountSid", value: request.accountSid, schema: s.string() }],
        query: [
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSipDomainResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update the attributes of a domain
   *
   * @remarks
   * Update the attributes of a domain
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSipDomain(
    request: Api20100401Domain.UpdateSipDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV2010AccountSipSipDomain, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "AccountSid", value: request.accountSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            {
              name: "VoiceFallbackMethod",
              value: request.voiceFallbackMethod,
              schema: s.optional(s.lazy(() => voiceFallbackMethodVariantSsuqwcSchema)),
            },
            { name: "VoiceFallbackUrl", value: request.voiceFallbackUrl, schema: s.optional(s.string()) },
            {
              name: "VoiceMethod",
              value: request.voiceMethod,
              schema: s.optional(s.lazy(() => voiceMethodUpdateSipDomainSchema)),
            },
            {
              name: "VoiceStatusCallbackMethod",
              value: request.voiceStatusCallbackMethod,
              schema: s.optional(s.lazy(() => voiceStatusCallbackMethodVariantQqkszqSchema)),
            },
            {
              name: "VoiceStatusCallbackUrl",
              value: request.voiceStatusCallbackUrl,
              schema: s.optional(s.string()),
            },
            { name: "VoiceUrl", value: request.voiceUrl, schema: s.optional(s.string()) },
            { name: "SipRegistration", value: request.sipRegistration, schema: s.optional(s.boolean()) },
            { name: "DomainName", value: request.domainName, schema: s.optional(s.string()) },
            {
              name: "EmergencyCallingEnabled",
              value: request.emergencyCallingEnabled,
              schema: s.optional(s.boolean()),
            },
            { name: "Secure", value: request.secure, schema: s.optional(s.boolean()) },
            { name: "ByocTrunkSid", value: request.byocTrunkSid, schema: s.optional(s.string()) },
            { name: "EmergencyCallerSid", value: request.emergencyCallerSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: apiV2010AccountSipSipDomainInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Api20100401Domain {
  export type CreateSipDomainRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the
     * resource.
     */
    accountSid: string;
    /**
     * The unique address you reserve on Twilio to which you route your SIP traffic. Domain names
     * can contain letters, digits, and "-" and must end with `sip.twilio.com`.
     */
    domainName: string;
    /**
     * A descriptive string that you created to describe the resource. It can be up to 64 characters
     * long.
     */
    friendlyName?: string;
    /** The URL we should when the domain receives a call. */
    voiceUrl?: string;
    /** The HTTP method we should use to call `voice_url`. Can be: `GET` or `POST`. */
    voiceMethod?: VoiceMethodVariantVtdubx;
    /**
     * The URL that we should call when an error occurs while retrieving or executing the TwiML from
     * `voice_url`.
     */
    voiceFallbackUrl?: string;
    /** The HTTP method we should use to call `voice_fallback_url`. Can be: `GET` or `POST`. */
    voiceFallbackMethod?: VoiceFallbackMethodVariantSsuqwc;
    /**
     * The URL that we should call to pass status parameters (such as call ended) to your
     * application.
     */
    voiceStatusCallbackUrl?: string;
    /**
     * The HTTP method we should use to call `voice_status_callback_url`. Can be: `GET` or `POST`.
     */
    voiceStatusCallbackMethod?: VoiceStatusCallbackMethodVariantQqkszq;
    /**
     * Whether to allow SIP Endpoints to register with the domain to receive calls. Can be `true` or
     * `false`. `true` allows SIP Endpoints to register with the domain to receive calls, `false`
     * does not.
     */
    sipRegistration?: boolean;
    /**
     * Whether emergency calling is enabled for the domain. If enabled, allows emergency calls on
     * the domain from phone numbers with validated addresses.
     */
    emergencyCallingEnabled?: boolean;
    /**
     * Whether secure SIP is enabled for the domain. If enabled, TLS will be enforced and SRTP will
     * be negotiated on all incoming calls to this sip domain.
     */
    secure?: boolean;
    /**
     * The SID of the BYOC Trunk(Bring Your Own Carrier) resource that the Sip Domain will be
     * associated with.
     */
    byocTrunkSid?: string;
    /**
     * Whether an emergency caller sid is configured for the domain. If present, this phone number
     * will be used as the callback for the emergency call.
     */
    emergencyCallerSid?: string;
  };

  export const createSipDomainRequestSchema: Schema<CreateSipDomainRequest> = s.lazySchema(() =>
    s.object<CreateSipDomainRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      domainName: s.string(),
      friendlyName: s.optional(s.string()),
      voiceUrl: s.optional(s.string().check(s.url())),
      voiceMethod: s.optional(s.lazy(() => voiceMethodVariantVtdubxSchema)),
      voiceFallbackUrl: s.optional(s.string().check(s.url())),
      voiceFallbackMethod: s.optional(s.lazy(() => voiceFallbackMethodVariantSsuqwcSchema)),
      voiceStatusCallbackUrl: s.optional(s.string().check(s.url())),
      voiceStatusCallbackMethod: s.optional(s.lazy(() => voiceStatusCallbackMethodVariantQqkszqSchema)),
      sipRegistration: s.optional(s.boolean()),
      emergencyCallingEnabled: s.optional(s.boolean()),
      secure: s.optional(s.boolean()),
      byocTrunkSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BY[0-9a-fA-F]{32}$")),
      ),
      emergencyCallerSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PN[0-9a-fA-F]{32}$")),
      ),
    }),
  );

  export type DeleteSipDomainRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
     * SipDomain resources to delete.
     */
    accountSid: string;
    /** The Twilio-provided string that uniquely identifies the SipDomain resource to delete. */
    sid: string;
  };

  export const deleteSipDomainRequestSchema: Schema<DeleteSipDomainRequest> = s.lazySchema(() =>
    s.object<DeleteSipDomainRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SD[0-9a-fA-F]{32}$")),
    }),
  );

  export type FetchSipDomainRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
     * SipDomain resource to fetch.
     */
    accountSid: string;
    /** The Twilio-provided string that uniquely identifies the SipDomain resource to fetch. */
    sid: string;
  };

  export const fetchSipDomainRequestSchema: Schema<FetchSipDomainRequest> = s.lazySchema(() =>
    s.object<FetchSipDomainRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SD[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListSipDomainRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
     * SipDomain resources to read.
     */
    accountSid: string;
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listSipDomainRequestSchema: Schema<ListSipDomainRequest> = s.lazySchema(() =>
    s.object<ListSipDomainRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type UpdateSipDomainRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
     * SipDomain resource to update.
     */
    accountSid: string;
    /** The Twilio-provided string that uniquely identifies the SipDomain resource to update. */
    sid: string;
    /**
     * A descriptive string that you created to describe the resource. It can be up to 64 characters
     * long.
     */
    friendlyName?: string;
    /** The HTTP method we should use to call `voice_fallback_url`. Can be: `GET` or `POST`. */
    voiceFallbackMethod?: VoiceFallbackMethodVariantSsuqwc;
    /**
     * The URL that we should call when an error occurs while retrieving or executing the TwiML
     * requested by `voice_url`.
     */
    voiceFallbackUrl?: string;
    /** The HTTP method we should use to call `voice_url` */
    voiceMethod?: VoiceMethodUpdateSipDomain;
    /**
     * The HTTP method we should use to call `voice_status_callback_url`. Can be: `GET` or `POST`.
     */
    voiceStatusCallbackMethod?: VoiceStatusCallbackMethodVariantQqkszq;
    /**
     * The URL that we should call to pass status parameters (such as call ended) to your
     * application.
     */
    voiceStatusCallbackUrl?: string;
    /** The URL we should call when the domain receives a call. */
    voiceUrl?: string;
    /**
     * Whether to allow SIP Endpoints to register with the domain to receive calls. Can be `true` or
     * `false`. `true` allows SIP Endpoints to register with the domain to receive calls, `false`
     * does not.
     */
    sipRegistration?: boolean;
    /**
     * The unique address you reserve on Twilio to which you route your SIP traffic. Domain names
     * can contain letters, digits, and "-" and must end with `sip.twilio.com`.
     */
    domainName?: string;
    /**
     * Whether emergency calling is enabled for the domain. If enabled, allows emergency calls on
     * the domain from phone numbers with validated addresses.
     */
    emergencyCallingEnabled?: boolean;
    /**
     * Whether secure SIP is enabled for the domain. If enabled, TLS will be enforced and SRTP will
     * be negotiated on all incoming calls to this sip domain.
     */
    secure?: boolean;
    /**
     * The SID of the BYOC Trunk(Bring Your Own Carrier) resource that the Sip Domain will be
     * associated with.
     */
    byocTrunkSid?: string;
    /**
     * Whether an emergency caller sid is configured for the domain. If present, this phone number
     * will be used as the callback for the emergency call.
     */
    emergencyCallerSid?: string;
  };

  export const updateSipDomainRequestSchema: Schema<UpdateSipDomainRequest> = s.lazySchema(() =>
    s.object<UpdateSipDomainRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SD[0-9a-fA-F]{32}$")),
      friendlyName: s.optional(s.string()),
      voiceFallbackMethod: s.optional(s.lazy(() => voiceFallbackMethodVariantSsuqwcSchema)),
      voiceFallbackUrl: s.optional(s.string().check(s.url())),
      voiceMethod: s.optional(s.lazy(() => voiceMethodUpdateSipDomainSchema)),
      voiceStatusCallbackMethod: s.optional(s.lazy(() => voiceStatusCallbackMethodVariantQqkszqSchema)),
      voiceStatusCallbackUrl: s.optional(s.string().check(s.url())),
      voiceUrl: s.optional(s.string().check(s.url())),
      sipRegistration: s.optional(s.boolean()),
      domainName: s.optional(s.string()),
      emergencyCallingEnabled: s.optional(s.boolean()),
      secure: s.optional(s.boolean()),
      byocTrunkSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BY[0-9a-fA-F]{32}$")),
      ),
      emergencyCallerSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PN[0-9a-fA-F]{32}$")),
      ),
    }),
  );
}

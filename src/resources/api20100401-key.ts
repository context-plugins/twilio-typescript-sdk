import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountKeyInternalSchema,
  type ApiV2010AccountKey,
} from "../models/api-v2010-account-key.js";
import { listKeyResponseInternalSchema, type ListKeyResponse } from "../models/list-key-response.js";
import type { Servers } from "../servers.js";

export class Api20100401Key {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * API keys
   *
   * @returns The resource was deleted successfully.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteKey(
    request: Api20100401Key.DeleteKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json"),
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
   * API keys
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchKey(
    request: Api20100401Key.FetchKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV2010AccountKey, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json"),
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
        success: { kind: "json", schema: apiV2010AccountKeyInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * API keys
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listKey(
    request: Api20100401Key.ListKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ListKeyResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/Keys.json"),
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
        success: { kind: "json", schema: listKeyResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * API keys
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateKey(
    request: Api20100401Key.UpdateKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV2010AccountKey, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "AccountSid", value: request.accountSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) }],
        },
      },
      {
        success: { kind: "json", schema: apiV2010AccountKeyInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Api20100401Key {
  export type DeleteKeyRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key
     * resources to delete.
     */
    accountSid: string;
    /** The Twilio-provided string that uniquely identifies the Key resource to delete. */
    sid: string;
  };

  export const deleteKeyRequestSchema: Schema<DeleteKeyRequest> = s.lazySchema(() =>
    s.object<DeleteKeyRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SK[0-9a-fA-F]{32}$")),
    }),
  );

  export type FetchKeyRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key
     * resource to fetch.
     */
    accountSid: string;
    /** The Twilio-provided string that uniquely identifies the Key resource to fetch. */
    sid: string;
  };

  export const fetchKeyRequestSchema: Schema<FetchKeyRequest> = s.lazySchema(() =>
    s.object<FetchKeyRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SK[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListKeyRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key
     * resources to read.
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

  export const listKeyRequestSchema: Schema<ListKeyRequest> = s.lazySchema(() =>
    s.object<ListKeyRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type UpdateKeyRequest = {
    /**
     * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key
     * resources to update.
     */
    accountSid: string;
    /** The Twilio-provided string that uniquely identifies the Key resource to update. */
    sid: string;
    /**
     * A descriptive string that you create to describe the resource. It can be up to 64 characters
     * long.
     */
    friendlyName?: string;
  };

  export const updateKeyRequestSchema: Schema<UpdateKeyRequest> = s.lazySchema(() =>
    s.object<UpdateKeyRequest>({
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SK[0-9a-fA-F]{32}$")),
      friendlyName: s.optional(s.string()),
    }),
  );
}

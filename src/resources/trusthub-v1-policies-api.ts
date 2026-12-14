import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listPoliciesResponseInternalSchema,
  type ListPoliciesResponse,
} from "../models/list-policies-response.js";
import { trusthubV1PoliciesInternalSchema, type TrusthubV1Policies } from "../models/trusthub-v1-policies.js";
import type { Servers } from "../servers.js";

export class TrusthubV1PoliciesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Fetch specific Policy Instance.
   *
   * @remarks
   * Fetch specific Policy Instance.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchPolicies(
    request: TrusthubV1PoliciesApi.FetchPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<TrusthubV1Policies, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTrusthub("/v1/Policies/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trusthubV1PoliciesInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all Policys.
   *
   * @remarks
   * Retrieve a list of all Policys.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicies(
    request: TrusthubV1PoliciesApi.ListPoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPoliciesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTrusthub("/v1/Policies"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPoliciesResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace TrusthubV1PoliciesApi {
  export type FetchPoliciesRequest = {
    /** The unique string that identifies the Policy resource. */
    sid: string;
  };

  export const fetchPoliciesRequestSchema: Schema<FetchPoliciesRequest> = s.lazySchema(() =>
    s.object<FetchPoliciesRequest>({
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RN[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListPoliciesRequest = {
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listPoliciesRequestSchema: Schema<ListPoliciesRequest> = s.lazySchema(() =>
    s.object<ListPoliciesRequest>({
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );
}

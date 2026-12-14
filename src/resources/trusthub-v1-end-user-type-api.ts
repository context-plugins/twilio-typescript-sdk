import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listEndUserTypeResponseTwilioTrusthubInternalSchema,
  type ListEndUserTypeResponseTwilioTrusthub,
} from "../models/list-end-user-type-response-twilio-trusthub.js";
import {
  trusthubV1EndUserTypeInternalSchema,
  type TrusthubV1EndUserType,
} from "../models/trusthub-v1-end-user-type.js";
import type { Servers } from "../servers.js";

export class TrusthubV1EndUserTypeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Fetch a specific End-User Type Instance.
   *
   * @remarks
   * Fetch a specific End-User Type Instance.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchEndUserType2(
    request: TrusthubV1EndUserTypeApi.FetchEndUserType2Request,
    options?: RequestOptions,
  ): ApiPromise<TrusthubV1EndUserType, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTrusthub("/v1/EndUserTypes/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trusthubV1EndUserTypeInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all End-User Types.
   *
   * @remarks
   * Retrieve a list of all End-User Types.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEndUserType2(
    request: TrusthubV1EndUserTypeApi.ListEndUserType2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListEndUserTypeResponseTwilioTrusthub, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTrusthub("/v1/EndUserTypes"),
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
        success: { kind: "json", schema: listEndUserTypeResponseTwilioTrusthubInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace TrusthubV1EndUserTypeApi {
  export type FetchEndUserType2Request = {
    /** The unique string that identifies the End-User Type resource. */
    sid: string;
  };

  export type ListEndUserType2Request = {
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listEndUserType2RequestSchema: Schema<ListEndUserType2Request> = s.lazySchema(() =>
    s.object<ListEndUserType2Request>({
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );
}

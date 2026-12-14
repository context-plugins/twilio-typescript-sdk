import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listSupportingDocumentTypeResponseTwilioTrusthubInternalSchema,
  type ListSupportingDocumentTypeResponseTwilioTrusthub,
} from "../models/list-supporting-document-type-response-twilio-trusthub.js";
import {
  trusthubV1SupportingDocumentTypeInternalSchema,
  type TrusthubV1SupportingDocumentType,
} from "../models/trusthub-v1-supporting-document-type.js";
import type { Servers } from "../servers.js";

export class TrusthubV1SupportingDocumentTypeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Fetch a specific Supporting Document Type Instance.
   *
   * @remarks
   * Fetch a specific Supporting Document Type Instance.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchSupportingDocumentType2(
    request: TrusthubV1SupportingDocumentTypeApi.FetchSupportingDocumentType2Request,
    options?: RequestOptions,
  ): ApiPromise<TrusthubV1SupportingDocumentType, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTrusthub("/v1/SupportingDocumentTypes/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trusthubV1SupportingDocumentTypeInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all Supporting Document Types.
   *
   * @remarks
   * Retrieve a list of all Supporting Document Types.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSupportingDocumentType2(
    request: TrusthubV1SupportingDocumentTypeApi.ListSupportingDocumentType2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListSupportingDocumentTypeResponseTwilioTrusthub, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTrusthub("/v1/SupportingDocumentTypes"),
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
        success: { kind: "json", schema: listSupportingDocumentTypeResponseTwilioTrusthubInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace TrusthubV1SupportingDocumentTypeApi {
  export type FetchSupportingDocumentType2Request = {
    /** The unique string that identifies the Supporting Document Type resource. */
    sid: string;
  };

  export type ListSupportingDocumentType2Request = {
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listSupportingDocumentType2RequestSchema: Schema<ListSupportingDocumentType2Request> =
    s.lazySchema(() =>
      s.object<ListSupportingDocumentType2Request>({
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
        page: s.optional(s.int().check(s.gte(0))),
        pageToken: s.optional(s.string()),
      }),
    );
}

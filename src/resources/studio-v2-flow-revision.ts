import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listFlowRevisionResponseInternalSchema,
  type ListFlowRevisionResponse,
} from "../models/list-flow-revision-response.js";
import {
  studioV2FlowFlowRevisionInternalSchema,
  type StudioV2FlowFlowRevision,
} from "../models/studio-v2-flow-flow-revision.js";
import type { Servers } from "../servers.js";

export class StudioV2FlowRevision {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Retrieve a specific Flow revision.
   *
   * @remarks
   * Retrieve a specific Flow revision.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchFlowRevision(
    request: StudioV2FlowRevision.FetchFlowRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<StudioV2FlowFlowRevision, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{Sid}/Revisions/{Revision}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "Sid", value: request.sid, schema: s.string() },
          { name: "Revision", value: request.revision, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: studioV2FlowFlowRevisionInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all Flows revisions.
   *
   * @remarks
   * Retrieve a list of all Flows revisions.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowRevision(
    request: StudioV2FlowRevision.ListFlowRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFlowRevisionResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{Sid}/Revisions"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowRevisionResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace StudioV2FlowRevision {
  export type FetchFlowRevisionRequest = {
    /** The SID of the Flow resource to fetch. */
    sid: string;
    /** Specific Revision number or can be `LatestPublished` and `LatestRevision`. */
    revision: string;
  };

  export const fetchFlowRevisionRequestSchema: Schema<FetchFlowRevisionRequest> = s.lazySchema(() =>
    s.object<FetchFlowRevisionRequest>({
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      revision: s.string(),
    }),
  );

  export type ListFlowRevisionRequest = {
    /** The SID of the Flow resource to fetch. */
    sid: string;
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listFlowRevisionRequestSchema: Schema<ListFlowRevisionRequest> = s.lazySchema(() =>
    s.object<ListFlowRevisionRequest>({
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );
}

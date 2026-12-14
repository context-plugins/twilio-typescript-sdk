import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  insightsMetadataResponseSchema,
  type InsightsMetadataResponse,
} from "../models/insights-metadata-response.js";
import { insightsQueryRequestSchema, type InsightsQueryRequest } from "../models/insights-query-request.js";
import {
  insightsQueryResponseSchema,
  type InsightsQueryResponse,
} from "../models/insights-query-response.js";
import {
  v3InsightsDomainsConversationsMetadata400ErrorFetchMetadataSchema,
  type V3InsightsDomainsConversationsMetadata400ErrorFetchMetadata,
} from "../models/v3-insights-domains-conversations-metadata400-error-fetch-metadata.js";
import {
  v3InsightsDomainsConversationsMetadata429ErrorFetchMetadataSchema,
  type V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata,
} from "../models/v3-insights-domains-conversations-metadata429-error-fetch-metadata.js";
import {
  v3InsightsDomainsConversationsMetadata500ErrorFetchMetadataSchema,
  type V3InsightsDomainsConversationsMetadata500ErrorFetchMetadata,
} from "../models/v3-insights-domains-conversations-metadata500-error-fetch-metadata.js";
import {
  v3InsightsDomainsConversationsQuery400ErrorModelSchema,
  type V3InsightsDomainsConversationsQuery400ErrorModel,
} from "../models/v3-insights-domains-conversations-query400-error-model.js";
import {
  v3InsightsDomainsConversationsQuery429ErrorModelSchema,
  type V3InsightsDomainsConversationsQuery429ErrorModel,
} from "../models/v3-insights-domains-conversations-query429-error-model.js";
import {
  v3InsightsDomainsConversationsQuery500ErrorModelSchema,
  type V3InsightsDomainsConversationsQuery500ErrorModel,
} from "../models/v3-insights-domains-conversations-query500-error-model.js";
import type { Servers } from "../servers.js";

/**
 * Twilio Insights API.
 */
export class TwilioInsights {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Execute a semantic query
   *
   * @remarks
   * Execute a semantic query against the Conversations domain.
   *
   * @returns Successful query response
   *
   * @throws {@link TwilioInsights.CreateQueryResultsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createQueryResults(
    request: TwilioInsights.CreateQueryResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<InsightsQueryResponse, TwilioInsights.CreateQueryResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioInsights("/v3/InsightsDomains/Conversations/Query"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [{ name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: insightsQueryRequestSchema },
      },
      {
        success: { kind: "json", schema: insightsQueryResponseSchema },
        errorFactory: TwilioInsights.CreateQueryResultsError,
      },
      options,
    );
  }

  /**
   * Fetch Metadata for the Conversations domain
   *
   * @remarks
   * Fetch Metadata for the Conversations domain.
   *
   * @returns successful operation
   *
   * @throws {@link TwilioInsights.FetchMetadataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchMetadata(
    options?: RequestOptions,
  ): ApiPromise<InsightsMetadataResponse, TwilioInsights.FetchMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioInsights("/v3/InsightsDomains/Conversations/Metadata"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: insightsMetadataResponseSchema },
        errorFactory: TwilioInsights.FetchMetadataError,
      },
      options,
    );
  }

  /**
   * Fetch semantic query results
   *
   * @returns Successful query response
   *
   * @throws {@link TwilioInsights.FetchQueryResultsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchQueryResults(
    request: TwilioInsights.FetchQueryResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<InsightsQueryResponse, TwilioInsights.FetchQueryResultsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioInsights("/v3/InsightsDomains/Conversations/Query"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [{ name: "pageToken", value: request.pageToken, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: insightsQueryResponseSchema },
        errorFactory: TwilioInsights.FetchQueryResultsError,
      },
      options,
    );
  }
}

export namespace TwilioInsights {
  export type CreateQueryResultsRequest = {
    /** Number of items per page */
    pageSize?: number;
    body: InsightsQueryRequest;
  };

  export const createQueryResultsRequestSchema: Schema<CreateQueryResultsRequest> = s.lazySchema(() =>
    s.object<CreateQueryResultsRequest>({
      pageSize: s.optional(s.int().check(s.gte(1))),
      body: insightsQueryRequestSchema,
    }),
  );

  export class CreateQueryResultsError extends ApiError {
    declare readonly payload:
      | Declared<
          "v3InsightsDomainsConversationsQuery400ErrorModel",
          V3InsightsDomainsConversationsQuery400ErrorModel
        >
      | Declared<
          "v3InsightsDomainsConversationsQuery429ErrorModel",
          V3InsightsDomainsConversationsQuery429ErrorModel
        >
      | Declared<
          "v3InsightsDomainsConversationsQuery500ErrorModel",
          V3InsightsDomainsConversationsQuery500ErrorModel
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQueryResultsError> = [
      {
        on: 400,
        kind: "v3InsightsDomainsConversationsQuery400ErrorModel",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsQuery400ErrorModelSchema },
      },
      {
        on: 429,
        kind: "v3InsightsDomainsConversationsQuery429ErrorModel",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsQuery429ErrorModelSchema },
      },
      {
        on: 500,
        kind: "v3InsightsDomainsConversationsQuery500ErrorModel",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsQuery500ErrorModelSchema },
      },
    ];
  }

  export class FetchMetadataError extends ApiError {
    declare readonly payload:
      | Declared<
          "v3InsightsDomainsConversationsMetadata400ErrorFetchMetadata",
          V3InsightsDomainsConversationsMetadata400ErrorFetchMetadata
        >
      | Declared<
          "v3InsightsDomainsConversationsMetadata429ErrorFetchMetadata",
          V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata
        >
      | Declared<
          "v3InsightsDomainsConversationsMetadata500ErrorFetchMetadata",
          V3InsightsDomainsConversationsMetadata500ErrorFetchMetadata
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchMetadataError> = [
      {
        on: 400,
        kind: "v3InsightsDomainsConversationsMetadata400ErrorFetchMetadata",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsMetadata400ErrorFetchMetadataSchema },
      },
      {
        on: 429,
        kind: "v3InsightsDomainsConversationsMetadata429ErrorFetchMetadata",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsMetadata429ErrorFetchMetadataSchema },
      },
      {
        on: 500,
        kind: "v3InsightsDomainsConversationsMetadata500ErrorFetchMetadata",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsMetadata500ErrorFetchMetadataSchema },
      },
    ];
  }

  export type FetchQueryResultsRequest = {
    /** Pagination token */
    pageToken: string;
  };

  export class FetchQueryResultsError extends ApiError {
    declare readonly payload:
      | Declared<
          "v3InsightsDomainsConversationsQuery400ErrorModel",
          V3InsightsDomainsConversationsQuery400ErrorModel
        >
      | Declared<
          "v3InsightsDomainsConversationsQuery429ErrorModel",
          V3InsightsDomainsConversationsQuery429ErrorModel
        >
      | Declared<
          "v3InsightsDomainsConversationsQuery500ErrorModel",
          V3InsightsDomainsConversationsQuery500ErrorModel
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchQueryResultsError> = [
      {
        on: 400,
        kind: "v3InsightsDomainsConversationsQuery400ErrorModel",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsQuery400ErrorModelSchema },
      },
      {
        on: 429,
        kind: "v3InsightsDomainsConversationsQuery429ErrorModel",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsQuery429ErrorModelSchema },
      },
      {
        on: 500,
        kind: "v3InsightsDomainsConversationsQuery500ErrorModel",
        decode: { kind: "json", schema: v3InsightsDomainsConversationsQuery500ErrorModelSchema },
      },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { badRequestModelSchema, type BadRequestModel } from "../models/bad-request-model.js";
import {
  conversationsV2CommunicationInternalSchema,
  type ConversationsV2Communication,
} from "../models/conversations-v2-communication.js";
import {
  internalServerErrorModelSchema,
  type InternalServerErrorModel,
} from "../models/internal-server-error-model.js";
import { notFoundModelSchema, type NotFoundModel } from "../models/not-found-model.js";
import {
  serviceUnavailableModelSchema,
  type ServiceUnavailableModel,
} from "../models/service-unavailable-model.js";
import { tooManyRequestsModelSchema, type TooManyRequestsModel } from "../models/too-many-requests-model.js";
import {
  v2ConversationsCommunicationsRequestInternalSchema,
  type V2ConversationsCommunicationsRequest,
} from "../models/v2-conversations-communications-request.js";
import {
  v2ConversationsCommunicationsResponseInternalSchema,
  type V2ConversationsCommunicationsResponse,
} from "../models/v2-conversations-communications-response.js";
import type { Servers } from "../servers.js";

/**
 * A communication is the smallest unit of interaction within a conversation. Each communication
 * represents a single event—such as an SMS message or a voice utterance.
 */
export class ConversationsV2CommunicationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Communication
   *
   * @remarks
   * Create a Communication.
   *
   * @returns Created
   *
   * @throws {@link ConversationsV2CommunicationApi.CreateCommunicationInConversationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCommunicationInConversation(
    request: ConversationsV2CommunicationApi.CreateCommunicationInConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ConversationsV2Communication,
    ConversationsV2CommunicationApi.CreateCommunicationInConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Communications",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ConversationSid", value: request.conversationSid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConversationsCommunicationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2CommunicationInternalSchema },
        errorFactory: ConversationsV2CommunicationApi.CreateCommunicationInConversationError,
      },
      options,
    );
  }

  /**
   * Fetch Communication
   *
   * @remarks
   * Retrieve a Communication.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2CommunicationApi.FetchCommunicationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchCommunication(
    request: ConversationsV2CommunicationApi.FetchCommunicationRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Communication, ConversationsV2CommunicationApi.FetchCommunicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Communications/{Sid}",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "ConversationSid", value: request.conversationSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV2CommunicationInternalSchema },
        errorFactory: ConversationsV2CommunicationApi.FetchCommunicationError,
      },
      options,
    );
  }

  /**
   * List Communications
   *
   * @remarks
   * Retrieve a list of Communications in a Conversation.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2CommunicationApi.ListCommunicationByConversationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCommunicationByConversation(
    request: ConversationsV2CommunicationApi.ListCommunicationByConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    V2ConversationsCommunicationsResponse,
    ConversationsV2CommunicationApi.ListCommunicationByConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Communications",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ConversationSid", value: request.conversationSid, schema: s.string() }],
        query: [
          { name: "channelId", value: request.channelId, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "pageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2ConversationsCommunicationsResponseInternalSchema },
        errorFactory: ConversationsV2CommunicationApi.ListCommunicationByConversationError,
      },
      options,
    );
  }
}

export namespace ConversationsV2CommunicationApi {
  export type CreateCommunicationInConversationRequest = {
    conversationSid: string;
    body?: V2ConversationsCommunicationsRequest;
  };

  export class CreateCommunicationInConversationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCommunicationInConversationError> = [
      { on: 400, kind: "badRequestModel", decode: { kind: "json", schema: badRequestModelSchema } },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      { on: 429, kind: "tooManyRequestsModel", decode: { kind: "json", schema: tooManyRequestsModelSchema } },
      {
        on: 500,
        kind: "internalServerErrorModel",
        decode: { kind: "json", schema: internalServerErrorModelSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableModel",
        decode: { kind: "json", schema: serviceUnavailableModelSchema },
      },
    ];
  }

  export type FetchCommunicationRequest = {
    conversationSid: string;
    sid: string;
  };

  export class FetchCommunicationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchCommunicationError> = [
      { on: 400, kind: "badRequestModel", decode: { kind: "json", schema: badRequestModelSchema } },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      { on: 429, kind: "tooManyRequestsModel", decode: { kind: "json", schema: tooManyRequestsModelSchema } },
      {
        on: 500,
        kind: "internalServerErrorModel",
        decode: { kind: "json", schema: internalServerErrorModelSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableModel",
        decode: { kind: "json", schema: serviceUnavailableModelSchema },
      },
    ];
  }

  export type ListCommunicationByConversationRequest = {
    conversationSid: string;
    /** Resource identifier to filter communications */
    channelId?: string;
    /** Maximum number of items to return @default 50 */
    pageSize?: number;
    /** Page token for pagination */
    pageToken?: string;
  };

  export const listCommunicationByConversationRequestSchema: Schema<ListCommunicationByConversationRequest> =
    s.lazySchema(() =>
      s.object<ListCommunicationByConversationRequest>({
        conversationSid: s.string(),
        channelId: s.optional(s.string()),
        pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 50),
        pageToken: s.optional(s.string()),
      }),
    );

  export class ListCommunicationByConversationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCommunicationByConversationError> = [
      { on: 400, kind: "badRequestModel", decode: { kind: "json", schema: badRequestModelSchema } },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      { on: 429, kind: "tooManyRequestsModel", decode: { kind: "json", schema: tooManyRequestsModelSchema } },
      {
        on: 500,
        kind: "internalServerErrorModel",
        decode: { kind: "json", schema: internalServerErrorModelSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableModel",
        decode: { kind: "json", schema: serviceUnavailableModelSchema },
      },
    ];
  }
}

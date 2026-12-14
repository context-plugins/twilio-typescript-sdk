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
import { conflictModelSchema, type ConflictModel } from "../models/conflict-model.js";
import {
  conversationsV2ConversationInternalSchema,
  type ConversationsV2Conversation,
} from "../models/conversations-v2-conversation.js";
import {
  conversationsV2OperationAcceptedInternalSchema,
  type ConversationsV2OperationAccepted,
} from "../models/conversations-v2-operation-accepted.js";
import {
  internalServerErrorModelSchema,
  type InternalServerErrorModel,
} from "../models/internal-server-error-model.js";
import { notFoundModelSchema, type NotFoundModel } from "../models/not-found-model.js";
import {
  serviceUnavailableModelSchema,
  type ServiceUnavailableModel,
} from "../models/service-unavailable-model.js";
import {
  statusListConversationByAccountSchema,
  type StatusListConversationByAccount,
} from "../models/status-list-conversation-by-account.js";
import { tooManyRequestsModelSchema, type TooManyRequestsModel } from "../models/too-many-requests-model.js";
import {
  v2ConversationsRequestPatchConversationByIdInternalSchema,
  type V2ConversationsRequestPatchConversationById,
} from "../models/v2-conversations-request-patch-conversation-by-id.js";
import {
  v2ConversationsRequestUpdateConversationByIdSchema,
  type V2ConversationsRequestUpdateConversationById,
} from "../models/v2-conversations-request-update-conversation-by-id.js";
import {
  v2ConversationsRequestInternalSchema,
  type V2ConversationsRequest,
} from "../models/v2-conversations-request.js";
import {
  v2ConversationsResponseInternalSchema,
  type V2ConversationsResponse,
} from "../models/v2-conversations-response.js";
import type { Servers } from "../servers.js";

/**
 * A conversation is a record of interactions between participants. It's the container for all
 * communications that occur during an interaction, including voice calls, SMS messages, and other
 * supported channels.
 */
export class ConversationsV2ConversationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a new Conversation
   *
   * @remarks
   * Create a new conversation
   *
   * @returns Created
   *
   * @throws {@link ConversationsV2ConversationApi.CreateConversationWithConfigError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConversationWithConfig(
    request: ConversationsV2ConversationApi.CreateConversationWithConfigRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ConversationsV2Conversation,
    ConversationsV2ConversationApi.CreateConversationWithConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConversationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2ConversationInternalSchema },
        errorFactory: ConversationsV2ConversationApi.CreateConversationWithConfigError,
      },
      options,
    );
  }

  /**
   * Delete a Conversation (async)
   *
   * @remarks
   * Asynchronously delete a conversation and all associated data. Returns 202 Accepted with an
   * Operation-Id for status tracking via GET /v2/ControlPlane/Operations/{operationId}.
   *
   * @returns Operation accepted for asynchronous processing
   *
   * @throws {@link ConversationsV2ConversationApi.DeleteConversationAsyncError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConversationAsync(
    request: ConversationsV2ConversationApi.DeleteConversationAsyncRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ConversationsV2OperationAccepted,
    ConversationsV2ConversationApi.DeleteConversationAsyncError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV2OperationAcceptedInternalSchema },
        errorFactory: ConversationsV2ConversationApi.DeleteConversationAsyncError,
      },
      options,
    );
  }

  /**
   * Fetch Conversation
   *
   * @remarks
   * Retrieve a Conversation.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ConversationApi.FetchConversation2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchConversation2(
    request: ConversationsV2ConversationApi.FetchConversation2Request,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.FetchConversation2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV2ConversationInternalSchema },
        errorFactory: ConversationsV2ConversationApi.FetchConversation2Error,
      },
      options,
    );
  }

  /**
   * List Conversations
   *
   * @remarks
   * Retrieve a list of Conversations.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ConversationApi.ListConversationByAccountError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConversationByAccount(
    request: ConversationsV2ConversationApi.ListConversationByAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V2ConversationsResponse, ConversationsV2ConversationApi.ListConversationByAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.array(s.lazy(() => statusListConversationByAccountSchema))),
          },
          { name: "channelId", value: request.channelId, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "pageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2ConversationsResponseInternalSchema },
        errorFactory: ConversationsV2ConversationApi.ListConversationByAccountError,
      },
      options,
    );
  }

  /**
   * Partially Update a Conversation
   *
   * @remarks
   * Partially update the details of an existing Conversation.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ConversationApi.PatchConversationByIdError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchConversationById(
    request: ConversationsV2ConversationApi.PatchConversationByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.PatchConversationByIdError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConversationsRequestPatchConversationByIdInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2ConversationInternalSchema },
        errorFactory: ConversationsV2ConversationApi.PatchConversationByIdError,
      },
      options,
    );
  }

  /**
   * Update a Conversation
   *
   * @remarks
   * Update an existing conversation
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ConversationApi.UpdateConversationByIdError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConversationById(
    request: ConversationsV2ConversationApi.UpdateConversationByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.UpdateConversationByIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConversationsRequestUpdateConversationByIdSchema)),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2ConversationInternalSchema },
        errorFactory: ConversationsV2ConversationApi.UpdateConversationByIdError,
      },
      options,
    );
  }
}

export namespace ConversationsV2ConversationApi {
  export type CreateConversationWithConfigRequest = {
    body?: V2ConversationsRequest;
  };

  export class CreateConversationWithConfigError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"conflictModel", ConflictModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConversationWithConfigError> = [
      { on: 400, kind: "badRequestModel", decode: { kind: "json", schema: badRequestModelSchema } },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      { on: 409, kind: "conflictModel", decode: { kind: "json", schema: conflictModelSchema } },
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

  export type DeleteConversationAsyncRequest = {
    sid: string;
    /**
     * Client-generated UUID key to ensure idempotent behavior. Submitting the same key returns the
     * original response without creating a duplicate operation. Keys are scoped to account + region
     * with a 24-hour TTL.
     */
    idempotencyKey?: string;
  };

  export const deleteConversationAsyncRequestSchema: Schema<DeleteConversationAsyncRequest> = s.lazySchema(
    () =>
      s.object<DeleteConversationAsyncRequest>({
        sid: s.string(),
        idempotencyKey: s.optional(
          s
            .string()
            .check(
              s.pattern("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"),
            ),
        ),
      }),
  );

  export class DeleteConversationAsyncError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"conflictModel", ConflictModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConversationAsyncError> = [
      { on: 400, kind: "badRequestModel", decode: { kind: "json", schema: badRequestModelSchema } },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      { on: 409, kind: "conflictModel", decode: { kind: "json", schema: conflictModelSchema } },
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

  export type FetchConversation2Request = {
    sid: string;
  };

  export class FetchConversation2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchConversation2Error> = [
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

  export type ListConversationByAccountRequest = {
    /** Filters for specific statuses */
    status?: StatusListConversationByAccount[];
    /** The resource identifier (such as callSid or messageSid) to filter conversations. */
    channelId?: string;
    /** Maximum number of items to return in a single response @default 50 */
    pageSize?: number;
    /** A URL-safe, base64-encoded token representing the page of results to return */
    pageToken?: string;
  };

  export const listConversationByAccountRequestSchema: Schema<ListConversationByAccountRequest> =
    s.lazySchema(() =>
      s.object<ListConversationByAccountRequest>({
        status: s.optional(s.array(s.lazy(() => statusListConversationByAccountSchema))),
        channelId: s.optional(s.string()),
        pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 50),
        pageToken: s.optional(s.string()),
      }),
    );

  export class ListConversationByAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConversationByAccountError> = [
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

  export type PatchConversationByIdRequest = {
    sid: string;
    /** The conversation fields to update */
    body?: V2ConversationsRequestPatchConversationById;
  };

  export class PatchConversationByIdError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchConversationByIdError> = [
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

  export type UpdateConversationByIdRequest = {
    sid: string;
    /** The conversation to update */
    body?: V2ConversationsRequestUpdateConversationById;
  };

  export class UpdateConversationByIdError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConversationByIdError> = [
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

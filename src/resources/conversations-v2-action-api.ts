import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestModelSchema, type BadRequestModel } from "../models/bad-request-model.js";
import {
  conversationsV2ActionSchema,
  type ConversationsV2Action,
} from "../models/conversations-v2-action.js";
import {
  conversationsV2SendMessageActionRequestInternalSchema,
  type ConversationsV2SendMessageActionRequest,
} from "../models/conversations-v2-send-message-action-request.js";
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
import type { Servers } from "../servers.js";

/**
 * Perform actions within a Conversation. Actions trigger side effects such as sending messages and
 * return 202 Accepted.
 */
export class ConversationsV2ActionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create an Action
   *
   * @remarks
   * Creates an Action within a Conversation. Currently supports SEND_MESSAGE, which sends a message
   * to recipients via the configured channel.
   *
   * Returns 202 Accepted with the Action in PENDING status. Poll `GET
   * /v2/Conversations/{ConversationId}/Actions/{ActionId}` to check completion.
   *
   * @returns Action accepted. Returns the Action in PENDING status.
   *
   * @throws {@link ConversationsV2ActionApi.CreateConversationActionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConversationAction(
    request: ConversationsV2ActionApi.CreateConversationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Action, ConversationsV2ActionApi.CreateConversationActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/Conversations/{ConversationId}/Actions"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ConversationId", value: request.conversationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: conversationsV2SendMessageActionRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: conversationsV2ActionSchema },
        errorFactory: ConversationsV2ActionApi.CreateConversationActionError,
      },
      options,
    );
  }

  /**
   * Get Action Status
   *
   * @remarks
   * Retrieve the current status of an Action.
   *
   * @returns Action status.
   *
   * @throws {@link ConversationsV2ActionApi.FetchConversationActionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchConversationAction(
    request: ConversationsV2ActionApi.FetchConversationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Action, ConversationsV2ActionApi.FetchConversationActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationId}/Actions/{ActionId}",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "ConversationId", value: request.conversationId, schema: s.string() },
          { name: "ActionId", value: request.actionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV2ActionSchema },
        errorFactory: ConversationsV2ActionApi.FetchConversationActionError,
      },
      options,
    );
  }
}

export namespace ConversationsV2ActionApi {
  export type CreateConversationActionRequest = {
    conversationId: string;
    /** The action to perform. */
    body: ConversationsV2SendMessageActionRequest;
  };

  export class CreateConversationActionError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConversationActionError> = [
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

  export type FetchConversationActionRequest = {
    conversationId: string;
    actionId: string;
  };

  export class FetchConversationActionError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchConversationActionError> = [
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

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
  conversationsV2ParticipantSchema,
  type ConversationsV2Participant,
} from "../models/conversations-v2-participant.js";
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
  v2ConversationsParticipantsRequestUpdateParticipantInConversationSchema,
  type V2ConversationsParticipantsRequestUpdateParticipantInConversation,
} from "../models/v2-conversations-participants-request-update-participant-in-conversation.js";
import {
  v2ConversationsParticipantsRequestSchema,
  type V2ConversationsParticipantsRequest,
} from "../models/v2-conversations-participants-request.js";
import {
  v2ConversationsParticipantsResponseSchema,
  type V2ConversationsParticipantsResponse,
} from "../models/v2-conversations-participants-response.js";
import type { Servers } from "../servers.js";

/**
 * A participant represents an actor involved in a conversation. Conversation Orchestrator assigns
 * each participant a type that identifies their role, such as customer, human agent, or AI agent.
 */
export class ConversationsV2ParticipantApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Participant
   *
   * @remarks
   * Create a Participant.
   *
   * @returns Created
   *
   * @throws {@link ConversationsV2ParticipantApi.CreateParticipantInConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createParticipantInConversation(
    request: ConversationsV2ParticipantApi.CreateParticipantInConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ConversationsV2Participant,
    ConversationsV2ParticipantApi.CreateParticipantInConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Participants",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ConversationSid", value: request.conversationSid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConversationsParticipantsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2ParticipantSchema },
        errorFactory: ConversationsV2ParticipantApi.CreateParticipantInConversationError,
      },
      options,
    );
  }

  /**
   * Fetch Participant
   *
   * @remarks
   * Retrieve a Participant.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ParticipantApi.FetchParticipant2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchParticipant2(
    request: ConversationsV2ParticipantApi.FetchParticipant2Request,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Participant, ConversationsV2ParticipantApi.FetchParticipant2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Participants/{Sid}",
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
        success: { kind: "json", schema: conversationsV2ParticipantSchema },
        errorFactory: ConversationsV2ParticipantApi.FetchParticipant2Error,
      },
      options,
    );
  }

  /**
   * List Participants
   *
   * @remarks
   * Retrieve a list of Participants in a Conversation.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ParticipantApi.ListParticipantByConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listParticipantByConversation(
    request: ConversationsV2ParticipantApi.ListParticipantByConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    V2ConversationsParticipantsResponse,
    ConversationsV2ParticipantApi.ListParticipantByConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Participants",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ConversationSid", value: request.conversationSid, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "pageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2ConversationsParticipantsResponseSchema },
        errorFactory: ConversationsV2ParticipantApi.ListParticipantByConversationError,
      },
      options,
    );
  }

  /**
   * Update a Participant
   *
   * @remarks
   * Update an existing Participant
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ParticipantApi.UpdateParticipantInConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateParticipantInConversation(
    request: ConversationsV2ParticipantApi.UpdateParticipantInConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ConversationsV2Participant,
    ConversationsV2ParticipantApi.UpdateParticipantInConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultTwilioConversations(
          "/v2/Conversations/{ConversationSid}/Participants/{Sid}",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "ConversationSid", value: request.conversationSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2ConversationsParticipantsRequestUpdateParticipantInConversationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2ParticipantSchema },
        errorFactory: ConversationsV2ParticipantApi.UpdateParticipantInConversationError,
      },
      options,
    );
  }
}

export namespace ConversationsV2ParticipantApi {
  export type CreateParticipantInConversationRequest = {
    conversationSid: string;
    body?: V2ConversationsParticipantsRequest;
  };

  export class CreateParticipantInConversationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"conflictModel", ConflictModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateParticipantInConversationError> = [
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

  export type FetchParticipant2Request = {
    conversationSid: string;
    sid: string;
  };

  export class FetchParticipant2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchParticipant2Error> = [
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

  export type ListParticipantByConversationRequest = {
    conversationSid: string;
    /** Maximum number of items to return @default 50 */
    pageSize?: number;
    /** Page token for pagination */
    pageToken?: string;
  };

  export const listParticipantByConversationRequestSchema: Schema<ListParticipantByConversationRequest> =
    s.lazySchema(() =>
      s.object<ListParticipantByConversationRequest>({
        conversationSid: s.string(),
        pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 50),
        pageToken: s.optional(s.string()),
      }),
    );

  export class ListParticipantByConversationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListParticipantByConversationError> = [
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

  export type UpdateParticipantInConversationRequest = {
    conversationSid: string;
    sid: string;
    body?: V2ConversationsParticipantsRequestUpdateParticipantInConversation;
  };

  export class UpdateParticipantInConversationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateParticipantInConversationError> = [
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

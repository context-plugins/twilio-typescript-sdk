import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { badRequestModelSchema, type BadRequestModel } from "../models/bad-request-model.js";
import { conflictModelSchema, type ConflictModel } from "../models/conflict-model.js";
import {
  conversationsV2ConfigurationInternalSchema,
  type ConversationsV2Configuration,
} from "../models/conversations-v2-configuration.js";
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
import { tooManyRequestsModelSchema, type TooManyRequestsModel } from "../models/too-many-requests-model.js";
import {
  v2ControlPlaneConfigurationsRequestUpdateConfigurationInternalSchema,
  v2ControlPlaneConfigurationsRequestUpdateConfigurationSchema,
  type V2ControlPlaneConfigurationsRequestUpdateConfiguration,
} from "../models/v2-control-plane-configurations-request-update-configuration.js";
import {
  v2ControlPlaneConfigurationsRequestInternalSchema,
  v2ControlPlaneConfigurationsRequestSchema,
  type V2ControlPlaneConfigurationsRequest,
} from "../models/v2-control-plane-configurations-request.js";
import {
  v2ControlPlaneConfigurationsResponseInternalSchema,
  type V2ControlPlaneConfigurationsResponse,
} from "../models/v2-control-plane-configurations-response.js";
import type { Servers } from "../servers.js";

/**
 * A conversation configuration is the top-level object in Conversation Orchestrator. It contains
 * the settings that define how Conversation Orchestrator captures traffic and connects to other
 * services.
 */
export class ConversationsV2ConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a Configuration
   *
   * @remarks
   * Create a new Configuration
   *
   * @returns Accepted - Operation created for asynchronous processing
   *
   * @throws {@link ConversationsV2ConfigurationApi.CreateConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConfiguration(
    request: ConversationsV2ConfigurationApi.CreateConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConfigurationApi.CreateConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/ControlPlane/Configurations"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ControlPlaneConfigurationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2OperationAcceptedInternalSchema },
        errorFactory: ConversationsV2ConfigurationApi.CreateConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Configuration
   *
   * @remarks
   * Delete a Configuration
   *
   * @returns Accepted - Operation created for asynchronous processing
   *
   * @throws {@link ConversationsV2ConfigurationApi.DeleteConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConfiguration(
    request: ConversationsV2ConfigurationApi.DeleteConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConfigurationApi.DeleteConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/ControlPlane/Configurations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV2OperationAcceptedInternalSchema },
        errorFactory: ConversationsV2ConfigurationApi.DeleteConfigurationError,
      },
      options,
    );
  }

  /**
   * Fetch Configuration
   *
   * @remarks
   * Retrieve a Configuration.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ConfigurationApi.FetchConfiguration2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchConfiguration2(
    request: ConversationsV2ConfigurationApi.FetchConfiguration2Request,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2Configuration, ConversationsV2ConfigurationApi.FetchConfiguration2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/ControlPlane/Configurations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV2ConfigurationInternalSchema },
        errorFactory: ConversationsV2ConfigurationApi.FetchConfiguration2Error,
      },
      options,
    );
  }

  /**
   * List Configurations
   *
   * @remarks
   * Retrieve a list of Configurations.
   *
   * @returns OK
   *
   * @throws {@link ConversationsV2ConfigurationApi.ListConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConfiguration(
    request: ConversationsV2ConfigurationApi.ListConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    V2ControlPlaneConfigurationsResponse,
    ConversationsV2ConfigurationApi.ListConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/ControlPlane/Configurations"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "pageToken", value: request.pageToken, schema: s.optional(s.string()) },
          { name: "memoryStoreId", value: request.memoryStoreId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2ControlPlaneConfigurationsResponseInternalSchema },
        errorFactory: ConversationsV2ConfigurationApi.ListConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Configuration
   *
   * @remarks
   * Update an existing Configuration
   *
   * @returns Accepted - Operation created for asynchronous processing
   *
   * @throws {@link ConversationsV2ConfigurationApi.UpdateConfiguration2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConfiguration2(
    request: ConversationsV2ConfigurationApi.UpdateConfiguration2Request,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConfigurationApi.UpdateConfiguration2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultTwilioConversations("/v2/ControlPlane/Configurations/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2ControlPlaneConfigurationsRequestUpdateConfigurationInternalSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: conversationsV2OperationAcceptedInternalSchema },
        errorFactory: ConversationsV2ConfigurationApi.UpdateConfiguration2Error,
      },
      options,
    );
  }
}

export namespace ConversationsV2ConfigurationApi {
  export type CreateConfigurationRequest = {
    /**
     * Client-generated UUID key to ensure idempotent behavior. Submitting the same key returns the
     * original response without creating a duplicate operation. Keys are scoped to account + region
     * with a 24-hour TTL.
     */
    idempotencyKey?: string;
    /** The configuration to create */
    body?: V2ControlPlaneConfigurationsRequest;
  };

  export const createConfigurationRequestSchema: Schema<CreateConfigurationRequest> = s.lazySchema(() =>
    s.object<CreateConfigurationRequest>({
      idempotencyKey: s.optional(
        s
          .string()
          .check(s.pattern("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$")),
      ),
      body: s.optional(s.lazy(() => v2ControlPlaneConfigurationsRequestSchema)),
    }),
  );

  export class CreateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"conflictModel", ConflictModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfigurationError> = [
      { on: 400, kind: "badRequestModel", decode: { kind: "json", schema: badRequestModelSchema } },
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

  export type DeleteConfigurationRequest = {
    sid: string;
    /**
     * Client-generated UUID key to ensure idempotent behavior. Submitting the same key returns the
     * original response without creating a duplicate operation. Keys are scoped to account + region
     * with a 24-hour TTL.
     */
    idempotencyKey?: string;
  };

  export const deleteConfigurationRequestSchema: Schema<DeleteConfigurationRequest> = s.lazySchema(() =>
    s.object<DeleteConfigurationRequest>({
      sid: s.string(),
      idempotencyKey: s.optional(
        s
          .string()
          .check(s.pattern("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$")),
      ),
    }),
  );

  export class DeleteConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"conflictModel", ConflictModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfigurationError> = [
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

  export type FetchConfiguration2Request = {
    sid: string;
  };

  export class FetchConfiguration2Error extends ApiError {
    declare readonly payload:
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<FetchConfiguration2Error> = [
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

  export type ListConfigurationRequest = {
    /** Maximum number of items to return in a single response @default 50 */
    pageSize?: number;
    /** A URL-safe, base64-encoded token representing the page of results to return */
    pageToken?: string;
    /** Filter configurations by Memory Store ID */
    memoryStoreId?: string;
  };

  export const listConfigurationRequestSchema: Schema<ListConfigurationRequest> = s.lazySchema(() =>
    s.object<ListConfigurationRequest>({
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 50),
      pageToken: s.optional(s.string()),
      memoryStoreId: s.optional(s.string().check(s.pattern("^mem_(store|service)_[0-7][0-9a-z]{25}$"))),
    }),
  );

  export class ListConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfigurationError> = [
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

  export type UpdateConfiguration2Request = {
    sid: string;
    /**
     * Client-generated UUID key to ensure idempotent behavior. Submitting the same key returns the
     * original response without creating a duplicate operation. Keys are scoped to account + region
     * with a 24-hour TTL.
     */
    idempotencyKey?: string;
    /** The configuration to update */
    body?: V2ControlPlaneConfigurationsRequestUpdateConfiguration;
  };

  export const updateConfiguration2RequestSchema: Schema<UpdateConfiguration2Request> = s.lazySchema(() =>
    s.object<UpdateConfiguration2Request>({
      sid: s.string(),
      idempotencyKey: s.optional(
        s
          .string()
          .check(s.pattern("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$")),
      ),
      body: s.optional(s.lazy(() => v2ControlPlaneConfigurationsRequestUpdateConfigurationSchema)),
    }),
  );

  export class UpdateConfiguration2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestModel", BadRequestModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"conflictModel", ConflictModel>
      | Declared<"tooManyRequestsModel", TooManyRequestsModel>
      | Declared<"internalServerErrorModel", InternalServerErrorModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfiguration2Error> = [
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
}

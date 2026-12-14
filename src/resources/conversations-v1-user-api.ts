import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceUserInternalSchema,
  type ConversationsV1ServiceServiceUser,
} from "../models/conversations-v1-service-service-user.js";
import {
  conversationsV1UserInternalSchema,
  type ConversationsV1User,
} from "../models/conversations-v1-user.js";
import {
  listServiceUserResponseInternalSchema,
  type ListServiceUserResponse,
} from "../models/list-service-user-response.js";
import { listUserResponseInternalSchema, type ListUserResponse } from "../models/list-user-response.js";
import {
  serviceUserEnumWebhookEnabledTypeSchema,
  type ServiceUserEnumWebhookEnabledType,
} from "../models/service-user-enum-webhook-enabled-type.js";
import {
  userEnumWebhookEnabledTypeSchema,
  type UserEnumWebhookEnabledType,
} from "../models/user-enum-webhook-enabled-type.js";
import type { Servers } from "../servers.js";

export class ConversationsV1UserApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add a new conversation user to your service
   *
   * @remarks
   * Add a new conversation user to your service
   *
   * @returns Created
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createServiceUser(
    request: ConversationsV1UserApi.CreateServiceUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV1ServiceServiceUser, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Services/{ChatServiceSid}/Users"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ChatServiceSid", value: request.chatServiceSid, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "X-Twilio-Webhook-Enabled",
            value: request.xTwilioWebhookEnabled,
            schema: s.optional(s.lazy(() => serviceUserEnumWebhookEnabledTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "Identity", value: request.identity, schema: s.string() },
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            { name: "Attributes", value: request.attributes, schema: s.optional(s.string()) },
            { name: "RoleSid", value: request.roleSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: conversationsV1ServiceServiceUserInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Add a new conversation user to your account's default service
   *
   * @remarks
   * Add a new conversation user to your account's default service
   *
   * @returns Created
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUser(
    request: ConversationsV1UserApi.CreateUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV1User, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Users"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Twilio-Webhook-Enabled",
            value: request.xTwilioWebhookEnabled,
            schema: s.optional(s.lazy(() => userEnumWebhookEnabledTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "Identity", value: request.identity, schema: s.string() },
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            { name: "Attributes", value: request.attributes, schema: s.optional(s.string()) },
            { name: "RoleSid", value: request.roleSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: conversationsV1UserInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Remove a conversation user from your service
   *
   * @remarks
   * Remove a conversation user from your service
   *
   * @returns The resource was deleted successfully.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteServiceUser(
    request: ConversationsV1UserApi.DeleteServiceUserRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Services/{ChatServiceSid}/Users/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "ChatServiceSid", value: request.chatServiceSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [
          {
            name: "X-Twilio-Webhook-Enabled",
            value: request.xTwilioWebhookEnabled,
            schema: s.optional(s.lazy(() => serviceUserEnumWebhookEnabledTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Remove a conversation user from your account's default service
   *
   * @remarks
   * Remove a conversation user from your account's default service
   *
   * @returns The resource was deleted successfully.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUser(
    request: ConversationsV1UserApi.DeleteUserRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Users/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "X-Twilio-Webhook-Enabled",
            value: request.xTwilioWebhookEnabled,
            schema: s.optional(s.lazy(() => userEnumWebhookEnabledTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Fetch a conversation user from your service
   *
   * @remarks
   * Fetch a conversation user from your service
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchServiceUser(
    request: ConversationsV1UserApi.FetchServiceUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV1ServiceServiceUser, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Services/{ChatServiceSid}/Users/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "ChatServiceSid", value: request.chatServiceSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV1ServiceServiceUserInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Fetch a conversation user from your account's default service
   *
   * @remarks
   * Fetch a conversation user from your account's default service
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchUser(
    request: ConversationsV1UserApi.FetchUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV1User, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Users/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: conversationsV1UserInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all conversation users in your service
   *
   * @remarks
   * Retrieve a list of all conversation users in your service
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServiceUser(
    request: ConversationsV1UserApi.ListServiceUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ListServiceUserResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Services/{ChatServiceSid}/Users"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "ChatServiceSid", value: request.chatServiceSid, schema: s.string() }],
        query: [
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listServiceUserResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all conversation users in your account's default service
   *
   * @remarks
   * Retrieve a list of all conversation users in your account's default service
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUser(
    request: ConversationsV1UserApi.ListUserRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListUserResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Users"),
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
        success: { kind: "json", schema: listUserResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update an existing conversation user in your service
   *
   * @remarks
   * Update an existing conversation user in your service
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateServiceUser(
    request: ConversationsV1UserApi.UpdateServiceUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV1ServiceServiceUser, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Services/{ChatServiceSid}/Users/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "ChatServiceSid", value: request.chatServiceSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [
          {
            name: "X-Twilio-Webhook-Enabled",
            value: request.xTwilioWebhookEnabled,
            schema: s.optional(s.lazy(() => serviceUserEnumWebhookEnabledTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            { name: "Attributes", value: request.attributes, schema: s.optional(s.string()) },
            { name: "RoleSid", value: request.roleSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: conversationsV1ServiceServiceUserInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update an existing conversation user in your account's default service
   *
   * @remarks
   * Update an existing conversation user in your account's default service
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUser(
    request: ConversationsV1UserApi.UpdateUserRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationsV1User, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioConversations("/v1/Users/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "X-Twilio-Webhook-Enabled",
            value: request.xTwilioWebhookEnabled,
            schema: s.optional(s.lazy(() => userEnumWebhookEnabledTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "FriendlyName", value: request.friendlyName, schema: s.optional(s.string()) },
            { name: "Attributes", value: request.attributes, schema: s.optional(s.string()) },
            { name: "RoleSid", value: request.roleSid, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: conversationsV1UserInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ConversationsV1UserApi {
  export type CreateServiceUserRequest = {
    /**
     * The SID of the [Conversation
     * Service](https://www.twilio.com/docs/conversations/api/service-resource) the User resource is
     * associated with.
     */
    chatServiceSid: string;
    /** The X-Twilio-Webhook-Enabled HTTP request header */
    xTwilioWebhookEnabled?: ServiceUserEnumWebhookEnabledType;
    /**
     * The application-defined string that uniquely identifies the resource's User within the
     * [Conversation Service](https://www.twilio.com/docs/conversations/api/service-resource). This
     * value is often a username or an email address, and is case-sensitive.
     */
    identity: string;
    /** The string that you assigned to describe the resource. */
    friendlyName?: string;
    /**
     * The JSON Object string that stores application-specific data. If attributes have not been
     * set, `{}` is returned.
     */
    attributes?: string;
    /**
     * The SID of a service-level
     * [Role](https://www.twilio.com/docs/conversations/api/role-resource) to assign to the user.
     */
    roleSid?: string;
  };

  export const createServiceUserRequestSchema: Schema<CreateServiceUserRequest> = s.lazySchema(() =>
    s.object<CreateServiceUserRequest>({
      chatServiceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      xTwilioWebhookEnabled: s.optional(s.lazy(() => serviceUserEnumWebhookEnabledTypeSchema)),
      identity: s.string(),
      friendlyName: s.optional(s.string()),
      attributes: s.optional(s.string()),
      roleSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RL[0-9a-fA-F]{32}$")),
      ),
    }),
  );

  export type CreateUserRequest = {
    /** The X-Twilio-Webhook-Enabled HTTP request header */
    xTwilioWebhookEnabled?: UserEnumWebhookEnabledType;
    /**
     * The application-defined string that uniquely identifies the resource's User within the
     * [Conversation Service](https://www.twilio.com/docs/conversations/api/service-resource). This
     * value is often a username or an email address, and is case-sensitive.
     */
    identity: string;
    /** The string that you assigned to describe the resource. */
    friendlyName?: string;
    /**
     * The JSON Object string that stores application-specific data. If attributes have not been
     * set, `{}` is returned.
     */
    attributes?: string;
    /**
     * The SID of a service-level
     * [Role](https://www.twilio.com/docs/conversations/api/role-resource) to assign to the user.
     */
    roleSid?: string;
  };

  export const createUserRequestSchema: Schema<CreateUserRequest> = s.lazySchema(() =>
    s.object<CreateUserRequest>({
      xTwilioWebhookEnabled: s.optional(s.lazy(() => userEnumWebhookEnabledTypeSchema)),
      identity: s.string(),
      friendlyName: s.optional(s.string()),
      attributes: s.optional(s.string()),
      roleSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RL[0-9a-fA-F]{32}$")),
      ),
    }),
  );

  export type DeleteServiceUserRequest = {
    /**
     * The SID of the [Conversation
     * Service](https://www.twilio.com/docs/conversations/api/service-resource) to delete the User
     * resource from.
     */
    chatServiceSid: string;
    /**
     * The SID of the User resource to delete. This value can be either the `sid` or the `identity`
     * of the User resource to delete.
     */
    sid: string;
    /** The X-Twilio-Webhook-Enabled HTTP request header */
    xTwilioWebhookEnabled?: ServiceUserEnumWebhookEnabledType;
  };

  export const deleteServiceUserRequestSchema: Schema<DeleteServiceUserRequest> = s.lazySchema(() =>
    s.object<DeleteServiceUserRequest>({
      chatServiceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      sid: s.string(),
      xTwilioWebhookEnabled: s.optional(s.lazy(() => serviceUserEnumWebhookEnabledTypeSchema)),
    }),
  );

  export type DeleteUserRequest = {
    /**
     * The SID of the User resource to delete. This value can be either the `sid` or the `identity`
     * of the User resource to delete.
     */
    sid: string;
    /** The X-Twilio-Webhook-Enabled HTTP request header */
    xTwilioWebhookEnabled?: UserEnumWebhookEnabledType;
  };

  export type FetchServiceUserRequest = {
    /**
     * The SID of the [Conversation
     * Service](https://www.twilio.com/docs/conversations/api/service-resource) to fetch the User
     * resource from.
     */
    chatServiceSid: string;
    /**
     * The SID of the User resource to fetch. This value can be either the `sid` or the `identity`
     * of the User resource to fetch.
     */
    sid: string;
  };

  export const fetchServiceUserRequestSchema: Schema<FetchServiceUserRequest> = s.lazySchema(() =>
    s.object<FetchServiceUserRequest>({
      chatServiceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      sid: s.string(),
    }),
  );

  export type FetchUserRequest = {
    /**
     * The SID of the User resource to fetch. This value can be either the `sid` or the `identity`
     * of the User resource to fetch.
     */
    sid: string;
  };

  export type ListServiceUserRequest = {
    /**
     * The SID of the [Conversation
     * Service](https://www.twilio.com/docs/conversations/api/service-resource) to read the User
     * resources from.
     */
    chatServiceSid: string;
    /** How many resources to return in each list page. The default is 50, and the maximum is 50. */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listServiceUserRequestSchema: Schema<ListServiceUserRequest> = s.lazySchema(() =>
    s.object<ListServiceUserRequest>({
      chatServiceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(50))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type ListUserRequest = {
    /** How many resources to return in each list page. The default is 50, and the maximum is 50. */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listUserRequestSchema: Schema<ListUserRequest> = s.lazySchema(() =>
    s.object<ListUserRequest>({
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(50))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type UpdateServiceUserRequest = {
    /**
     * The SID of the [Conversation
     * Service](https://www.twilio.com/docs/conversations/api/service-resource) the User resource is
     * associated with.
     */
    chatServiceSid: string;
    /**
     * The SID of the User resource to update. This value can be either the `sid` or the `identity`
     * of the User resource to update.
     */
    sid: string;
    /** The X-Twilio-Webhook-Enabled HTTP request header */
    xTwilioWebhookEnabled?: ServiceUserEnumWebhookEnabledType;
    /** The string that you assigned to describe the resource. */
    friendlyName?: string;
    /**
     * The JSON Object string that stores application-specific data. If attributes have not been
     * set, `{}` is returned.
     */
    attributes?: string;
    /**
     * The SID of a service-level
     * [Role](https://www.twilio.com/docs/conversations/api/role-resource) to assign to the user.
     */
    roleSid?: string;
  };

  export const updateServiceUserRequestSchema: Schema<UpdateServiceUserRequest> = s.lazySchema(() =>
    s.object<UpdateServiceUserRequest>({
      chatServiceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      sid: s.string(),
      xTwilioWebhookEnabled: s.optional(s.lazy(() => serviceUserEnumWebhookEnabledTypeSchema)),
      friendlyName: s.optional(s.string()),
      attributes: s.optional(s.string()),
      roleSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RL[0-9a-fA-F]{32}$")),
      ),
    }),
  );

  export type UpdateUserRequest = {
    /**
     * The SID of the User resource to update. This value can be either the `sid` or the `identity`
     * of the User resource to update.
     */
    sid: string;
    /** The X-Twilio-Webhook-Enabled HTTP request header */
    xTwilioWebhookEnabled?: UserEnumWebhookEnabledType;
    /** The string that you assigned to describe the resource. */
    friendlyName?: string;
    /**
     * The JSON Object string that stores application-specific data. If attributes have not been
     * set, `{}` is returned.
     */
    attributes?: string;
    /**
     * The SID of a service-level
     * [Role](https://www.twilio.com/docs/conversations/api/role-resource) to assign to the user.
     */
    roleSid?: string;
  };

  export const updateUserRequestSchema: Schema<UpdateUserRequest> = s.lazySchema(() =>
    s.object<UpdateUserRequest>({
      sid: s.string(),
      xTwilioWebhookEnabled: s.optional(s.lazy(() => userEnumWebhookEnabledTypeSchema)),
      friendlyName: s.optional(s.string()),
      attributes: s.optional(s.string()),
      roleSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RL[0-9a-fA-F]{32}$")),
      ),
    }),
  );
}

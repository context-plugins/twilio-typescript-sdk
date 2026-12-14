import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { flexV1WebChannelInternalSchema, type FlexV1WebChannel } from "../models/flex-v1-web-channel.js";
import {
  listWebChannelResponseInternalSchema,
  type ListWebChannelResponse,
} from "../models/list-web-channel-response.js";
import {
  webChannelEnumChatStatusSchema,
  type WebChannelEnumChatStatus,
} from "../models/web-channel-enum-chat-status.js";
import type { Servers } from "../servers.js";

export class FlexV1WebChannelApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  createWebChannel(
    request: FlexV1WebChannelApi.CreateWebChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<FlexV1WebChannel, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioFlex("/v1/WebChannels"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "FlexFlowSid", value: request.flexFlowSid, schema: s.string() },
            { name: "Identity", value: request.identity, schema: s.string() },
            { name: "CustomerFriendlyName", value: request.customerFriendlyName, schema: s.string() },
            { name: "ChatFriendlyName", value: request.chatFriendlyName, schema: s.string() },
            { name: "ChatUniqueName", value: request.chatUniqueName, schema: s.optional(s.string()) },
            { name: "PreEngagementData", value: request.preEngagementData, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: flexV1WebChannelInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  deleteWebChannel(
    request: FlexV1WebChannelApi.DeleteWebChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultTwilioFlex("/v1/WebChannels/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  fetchWebChannel(
    request: FlexV1WebChannelApi.FetchWebChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<FlexV1WebChannel, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioFlex("/v1/WebChannels/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: flexV1WebChannelInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  listWebChannel(
    request: FlexV1WebChannelApi.ListWebChannelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWebChannelResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioFlex("/v1/WebChannels"),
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
        success: { kind: "json", schema: listWebChannelResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  updateWebChannel(
    request: FlexV1WebChannelApi.UpdateWebChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<FlexV1WebChannel, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioFlex("/v1/WebChannels/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "Sid", value: request.sid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "ChatStatus",
              value: request.chatStatus,
              schema: s.optional(s.lazy(() => webChannelEnumChatStatusSchema)),
            },
            { name: "PostEngagementData", value: request.postEngagementData, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: flexV1WebChannelInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace FlexV1WebChannelApi {
  export type CreateWebChannelRequest = {
    /** The SID of the Flex Flow. */
    flexFlowSid: string;
    /** The chat identity. */
    identity: string;
    /** The chat participant's friendly name. */
    customerFriendlyName: string;
    /** The chat channel's friendly name. */
    chatFriendlyName: string;
    /** The chat channel's unique name. */
    chatUniqueName?: string;
    /** The pre-engagement data. */
    preEngagementData?: string;
  };

  export const createWebChannelRequestSchema: Schema<CreateWebChannelRequest> = s.lazySchema(() =>
    s.object<CreateWebChannelRequest>({
      flexFlowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FO[0-9a-fA-F]{32}$")),
      identity: s.string(),
      customerFriendlyName: s.string(),
      chatFriendlyName: s.string(),
      chatUniqueName: s.optional(s.string()),
      preEngagementData: s.optional(s.string()),
    }),
  );

  export type DeleteWebChannelRequest = {
    /** The SID of the WebChannel resource to delete. */
    sid: string;
  };

  export const deleteWebChannelRequestSchema: Schema<DeleteWebChannelRequest> = s.lazySchema(() =>
    s.object<DeleteWebChannelRequest>({
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
    }),
  );

  export type FetchWebChannelRequest = {
    /** The SID of the WebChannel resource to fetch. */
    sid: string;
  };

  export const fetchWebChannelRequestSchema: Schema<FetchWebChannelRequest> = s.lazySchema(() =>
    s.object<FetchWebChannelRequest>({
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListWebChannelRequest = {
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listWebChannelRequestSchema: Schema<ListWebChannelRequest> = s.lazySchema(() =>
    s.object<ListWebChannelRequest>({
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type UpdateWebChannelRequest = {
    /** The SID of the WebChannel resource to update. */
    sid: string;
    chatStatus?: WebChannelEnumChatStatus;
    /** The post-engagement data. */
    postEngagementData?: string;
  };

  export const updateWebChannelRequestSchema: Schema<UpdateWebChannelRequest> = s.lazySchema(() =>
    s.object<UpdateWebChannelRequest>({
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
      chatStatus: s.optional(s.lazy(() => webChannelEnumChatStatusSchema)),
      postEngagementData: s.optional(s.string()),
    }),
  );
}

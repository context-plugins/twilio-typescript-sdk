import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { executionEnumStatusSchema, type ExecutionEnumStatus } from "../models/execution-enum-status.js";
import {
  listExecutionResponseTwilioStudioInternalSchema,
  type ListExecutionResponseTwilioStudio,
} from "../models/list-execution-response-twilio-studio.js";
import {
  studioV2FlowExecutionInternalSchema,
  type StudioV2FlowExecution,
} from "../models/studio-v2-flow-execution.js";
import type { Servers } from "../servers.js";

export class StudioV2Execution {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Triggers a new Execution for the Flow
   *
   * @remarks
   * Triggers a new Execution for the Flow
   *
   * @returns Created
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createExecution2(
    request: StudioV2Execution.CreateExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<StudioV2FlowExecution, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{FlowSid}/Executions"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "FlowSid", value: request.flowSid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "To", value: request.to, schema: s.string() },
            { name: "From", value: request.from, schema: s.string() },
            { name: "Parameters", value: request.parameters, schema: s.optional(s.unknown()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: studioV2FlowExecutionInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete the Execution and all Steps relating to it.
   *
   * @remarks
   * Delete the Execution and all Steps relating to it.
   *
   * @returns The resource was deleted successfully.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteExecution2(
    request: StudioV2Execution.DeleteExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{FlowSid}/Executions/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "FlowSid", value: request.flowSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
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

  /**
   * Retrieve an Execution
   *
   * @remarks
   * Retrieve an Execution
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchExecution2(
    request: StudioV2Execution.FetchExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<StudioV2FlowExecution, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{FlowSid}/Executions/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "FlowSid", value: request.flowSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: studioV2FlowExecutionInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Retrieve a list of all Executions for the Flow.
   *
   * @remarks
   * Retrieve a list of all Executions for the Flow.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExecution2(
    request: StudioV2Execution.ListExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<ListExecutionResponseTwilioStudio, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{FlowSid}/Executions"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "FlowSid", value: request.flowSid, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => executionEnumStatusSchema)),
          },
          { name: "DateCreatedFrom", value: request.dateCreatedFrom, schema: s.optional(s.dateTime()) },
          { name: "DateCreatedTo", value: request.dateCreatedTo, schema: s.optional(s.dateTime()) },
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listExecutionResponseTwilioStudioInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update the status of an Execution to `ended`.
   *
   * @remarks
   * Update the status of an Execution to `ended`.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateExecution2(
    request: StudioV2Execution.UpdateExecution2Request,
    options?: RequestOptions,
  ): ApiPromise<StudioV2FlowExecution, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioStudio("/v2/Flows/{FlowSid}/Executions/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "FlowSid", value: request.flowSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "Status", value: request.status, schema: executionEnumStatusSchema }],
        },
      },
      {
        success: { kind: "json", schema: studioV2FlowExecutionInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace StudioV2Execution {
  export type CreateExecution2Request = {
    /** The SID of the Excecution's Flow. */
    flowSid: string;
    /**
     * The Contact phone number to start a Studio Flow Execution, available as variable
     * `{{contact.channel.address}}`.
     */
    to: string;
    /**
     * The Twilio phone number to send messages or initiate calls from during the Flow's Execution.
     * Available as variable `{{flow.channel.address}}`. For SMS, this can also be a Messaging
     * Service SID.
     */
    from: string;
    /**
     * JSON data that will be added to the Flow's context and that can be accessed as variables
     * inside your Flow. For example, if you pass in `Parameters={"name":"Zeke"}`, a widget in your
     * Flow can reference the variable `{{flow.data.name}}`, which returns "Zeke". Note: the JSON
     * value must explicitly be passed as a string, not as a hash object. Depending on your
     * particular HTTP library, you may need to add quotes or URL encode the JSON string.
     */
    parameters?: unknown;
  };

  export const createExecution2RequestSchema: Schema<CreateExecution2Request> = s.lazySchema(() =>
    s.object<CreateExecution2Request>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      to: s.string(),
      from: s.string(),
      parameters: s.optional(s.unknown()),
    }),
  );

  export type DeleteExecution2Request = {
    /** The SID of the Flow with the Execution resources to delete. */
    flowSid: string;
    /** The SID of the Execution resource to delete. */
    sid: string;
  };

  export const deleteExecution2RequestSchema: Schema<DeleteExecution2Request> = s.lazySchema(() =>
    s.object<DeleteExecution2Request>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
    }),
  );

  export type FetchExecution2Request = {
    /** The SID of the Flow with the Execution resource to fetch */
    flowSid: string;
    /** The SID of the Execution resource to fetch. */
    sid: string;
  };

  export const fetchExecution2RequestSchema: Schema<FetchExecution2Request> = s.lazySchema(() =>
    s.object<FetchExecution2Request>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListExecution2Request = {
    /** The SID of the Flow with the Execution resources to read. */
    flowSid: string;
    /** Only show Execution resources with the given status. Can be: `active` or `ended`. */
    status?: ExecutionEnumStatus;
    /**
     * Only show Execution resources starting on or after this [ISO
     * 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time, given as
     * `YYYY-MM-DDThh:mm:ss-hh:mm`.
     */
    dateCreatedFrom?: Date;
    /**
     * Only show Execution resources starting before this [ISO
     * 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time, given as
     * `YYYY-MM-DDThh:mm:ss-hh:mm`.
     */
    dateCreatedTo?: Date;
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listExecution2RequestSchema: Schema<ListExecution2Request> = s.lazySchema(() =>
    s.object<ListExecution2Request>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      status: s.optional(s.lazy(() => executionEnumStatusSchema)),
      dateCreatedFrom: s.optional(s.dateTime()),
      dateCreatedTo: s.optional(s.dateTime()),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type UpdateExecution2Request = {
    /** The SID of the Flow with the Execution resources to update. */
    flowSid: string;
    /** The SID of the Execution resource to update. */
    sid: string;
    /** The status of the Execution. Can be: `active` or `ended`. */
    status: ExecutionEnumStatus;
  };

  export const updateExecution2RequestSchema: Schema<UpdateExecution2Request> = s.lazySchema(() =>
    s.object<UpdateExecution2Request>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
      status: executionEnumStatusSchema,
    }),
  );
}

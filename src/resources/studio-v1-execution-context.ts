import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  studioV1FlowExecutionExecutionContextInternalSchema,
  type StudioV1FlowExecutionExecutionContext,
} from "../models/studio-v1-flow-execution-execution-context.js";
import type { Servers } from "../servers.js";

export class StudioV1ExecutionContext {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Retrieve the most recent context for an Execution.
   *
   * @remarks
   * Retrieve the most recent context for an Execution.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchExecutionContext(
    request: StudioV1ExecutionContext.FetchExecutionContextRequest,
    options?: RequestOptions,
  ): ApiPromise<StudioV1FlowExecutionExecutionContext, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio(
          "/v1/Flows/{FlowSid}/Executions/{ExecutionSid}/Context",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "FlowSid", value: request.flowSid, schema: s.string() },
          { name: "ExecutionSid", value: request.executionSid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: studioV1FlowExecutionExecutionContextInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace StudioV1ExecutionContext {
  export type FetchExecutionContextRequest = {
    /** The SID of the Flow with the Execution context to fetch. */
    flowSid: string;
    /** The SID of the Execution context to fetch. */
    executionSid: string;
  };

  export const fetchExecutionContextRequestSchema: Schema<FetchExecutionContextRequest> = s.lazySchema(() =>
    s.object<FetchExecutionContextRequest>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      executionSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
    }),
  );
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  studioV2FlowExecutionExecutionStepExecutionStepContextInternalSchema,
  type StudioV2FlowExecutionExecutionStepExecutionStepContext,
} from "../models/studio-v2-flow-execution-execution-step-execution-step-context.js";
import type { Servers } from "../servers.js";

export class StudioV2ExecutionStepContext {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Retrieve the context for an Execution Step.
   *
   * @remarks
   * Retrieve the context for an Execution Step.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchExecutionStepContext2(
    request: StudioV2ExecutionStepContext.FetchExecutionStepContext2Request,
    options?: RequestOptions,
  ): ApiPromise<StudioV2FlowExecutionExecutionStepExecutionStepContext, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio(
          "/v2/Flows/{FlowSid}/Executions/{ExecutionSid}/Steps/{StepSid}/Context",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "FlowSid", value: request.flowSid, schema: s.string() },
          { name: "ExecutionSid", value: request.executionSid, schema: s.string() },
          { name: "StepSid", value: request.stepSid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: studioV2FlowExecutionExecutionStepExecutionStepContextInternalSchema,
        },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace StudioV2ExecutionStepContext {
  export type FetchExecutionStepContext2Request = {
    /** The SID of the Flow with the Step to fetch. */
    flowSid: string;
    /** The SID of the Execution resource with the Step to fetch. */
    executionSid: string;
    /** The SID of the Step to fetch. */
    stepSid: string;
  };

  export const fetchExecutionStepContext2RequestSchema: Schema<FetchExecutionStepContext2Request> =
    s.lazySchema(() =>
      s.object<FetchExecutionStepContext2Request>({
        flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
        executionSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
        stepSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FT[0-9a-fA-F]{32}$")),
      }),
    );
}

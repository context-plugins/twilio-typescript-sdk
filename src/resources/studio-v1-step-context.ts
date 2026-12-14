import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  studioV1FlowEngagementStepStepContextInternalSchema,
  type StudioV1FlowEngagementStepStepContext,
} from "../models/studio-v1-flow-engagement-step-step-context.js";
import type { Servers } from "../servers.js";

export class StudioV1StepContext {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Retrieve the context for an Engagement Step.
   *
   * @remarks
   * Retrieve the context for an Engagement Step.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchStepContext(
    request: StudioV1StepContext.FetchStepContextRequest,
    options?: RequestOptions,
  ): ApiPromise<StudioV1FlowEngagementStepStepContext, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioStudio(
          "/v1/Flows/{FlowSid}/Engagements/{EngagementSid}/Steps/{StepSid}/Context",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "FlowSid", value: request.flowSid, schema: s.string() },
          { name: "EngagementSid", value: request.engagementSid, schema: s.string() },
          { name: "StepSid", value: request.stepSid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: studioV1FlowEngagementStepStepContextInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace StudioV1StepContext {
  export type FetchStepContextRequest = {
    /** The SID of the Flow with the Step to fetch. */
    flowSid: string;
    /** The SID of the Engagement with the Step to fetch. */
    engagementSid: string;
    /** The SID of the Step to fetch */
    stepSid: string;
  };

  export const fetchStepContextRequestSchema: Schema<FetchStepContextRequest> = s.lazySchema(() =>
    s.object<FetchStepContextRequest>({
      flowSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      engagementSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
      stepSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FT[0-9a-fA-F]{32}$")),
    }),
  );
}

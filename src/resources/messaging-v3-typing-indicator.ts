import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  typingIndicatorRequestInternalSchema,
  type TypingIndicatorRequest,
} from "../models/unions/typing-indicator-request.js";
import {
  v3IndicatorsTypingJsonResponseSchema,
  type V3IndicatorsTypingJsonResponse,
} from "../models/v3-indicators-typing-json-response.js";
import {
  v3IndicatorsTypingJson400ErrorCreateV3TypingIndicatorSchema,
  type V3IndicatorsTypingJson400ErrorCreateV3TypingIndicator,
} from "../models/v3-indicators-typing-json400-error-create-v3-typing-indicator.js";
import {
  v3IndicatorsTypingJson401ErrorCreateV3TypingIndicatorSchema,
  type V3IndicatorsTypingJson401ErrorCreateV3TypingIndicator,
} from "../models/v3-indicators-typing-json401-error-create-v3-typing-indicator.js";
import {
  v3IndicatorsTypingJson403ErrorCreateV3TypingIndicatorSchema,
  type V3IndicatorsTypingJson403ErrorCreateV3TypingIndicator,
} from "../models/v3-indicators-typing-json403-error-create-v3-typing-indicator.js";
import type { Servers } from "../servers.js";

/**
 * Send typing indicators to OTT channel recipients (WhatsApp, Apple Messages for Business).
 */
export class MessagingV3TypingIndicator {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Send a typing indicator
   *
   * @remarks
   * Send a typing indicator to notify the recipient that you are composing a message. Supported
   * channels: WhatsApp, Apple Messages for Business. The request body varies by channel — use the
   * `channel` field as the discriminator.
   *
   * @returns Typing indicator was successfully sent to the recipient.
   *
   * @throws {@link MessagingV3TypingIndicator.CreateV3TypingIndicatorError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createV3TypingIndicator(
    request: MessagingV3TypingIndicator.CreateV3TypingIndicatorRequest,
    options?: RequestOptions,
  ): ApiPromise<V3IndicatorsTypingJsonResponse, MessagingV3TypingIndicator.CreateV3TypingIndicatorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioMessaging("/v3/Indicators/Typing.json"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: typingIndicatorRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: v3IndicatorsTypingJsonResponseSchema },
        errorFactory: MessagingV3TypingIndicator.CreateV3TypingIndicatorError,
      },
      options,
    );
  }
}

export namespace MessagingV3TypingIndicator {
  export type CreateV3TypingIndicatorRequest = {
    body: TypingIndicatorRequest;
  };

  export class CreateV3TypingIndicatorError extends ApiError {
    declare readonly payload:
      | Declared<
          "v3IndicatorsTypingJson400ErrorCreateV3TypingIndicator",
          V3IndicatorsTypingJson400ErrorCreateV3TypingIndicator
        >
      | Declared<
          "v3IndicatorsTypingJson401ErrorCreateV3TypingIndicator",
          V3IndicatorsTypingJson401ErrorCreateV3TypingIndicator
        >
      | Declared<
          "v3IndicatorsTypingJson403ErrorCreateV3TypingIndicator",
          V3IndicatorsTypingJson403ErrorCreateV3TypingIndicator
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateV3TypingIndicatorError> = [
      {
        on: 400,
        kind: "v3IndicatorsTypingJson400ErrorCreateV3TypingIndicator",
        decode: { kind: "json", schema: v3IndicatorsTypingJson400ErrorCreateV3TypingIndicatorSchema },
      },
      {
        on: 401,
        kind: "v3IndicatorsTypingJson401ErrorCreateV3TypingIndicator",
        decode: { kind: "json", schema: v3IndicatorsTypingJson401ErrorCreateV3TypingIndicatorSchema },
      },
      {
        on: 403,
        kind: "v3IndicatorsTypingJson403ErrorCreateV3TypingIndicator",
        decode: { kind: "json", schema: v3IndicatorsTypingJson403ErrorCreateV3TypingIndicatorSchema },
      },
    ];
  }
}

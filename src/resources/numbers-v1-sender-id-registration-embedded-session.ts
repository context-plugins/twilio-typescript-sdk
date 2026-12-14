import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  numbersV1CreateEmbeddedSessionRequestInternalSchema,
  numbersV1CreateEmbeddedSessionRequestSchema,
  type NumbersV1CreateEmbeddedSessionRequest,
} from "../models/numbers-v1-create-embedded-session-request.js";
import {
  numbersV1CreateEmbeddedSessionResponseInternalSchema,
  type NumbersV1CreateEmbeddedSessionResponse,
} from "../models/numbers-v1-create-embedded-session-response.js";
import {
  v1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
  type V1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession,
} from "../models/v1-sender-id-registrations-embedded-sessions400-error-create-sender-id-registration-embedded-session.js";
import {
  v1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
  type V1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession,
} from "../models/v1-sender-id-registrations-embedded-sessions404-error-create-sender-id-registration-embedded-session.js";
import {
  v1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
  type V1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession,
} from "../models/v1-sender-id-registrations-embedded-sessions409-error-create-sender-id-registration-embedded-session.js";
import {
  v1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
  type V1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession,
} from "../models/v1-sender-id-registrations-embedded-sessions500-error-create-sender-id-registration-embedded-session.js";
import type { Servers } from "../servers.js";

export class NumbersV1SenderIdRegistrationEmbeddedSession {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Embedded Session
   *
   * @remarks
   * Creates a new embedded Persona inquiry session for an existing registration in DRAFT or
   * TWILIO_REJECTED status. Use this to resume an incomplete registration or resubmit a rejected
   * one.
   *
   * @returns Created
   *
   * @throws {@link
   * NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSenderIdRegistrationEmbeddedSession(
    request: NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    NumbersV1CreateEmbeddedSessionResponse,
    NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioNumbers(
          "/v1/SenderIdRegistrations/{BundleSid}/EmbeddedSessions",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "BundleSid", value: request.bundleSid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: numbersV1CreateEmbeddedSessionRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: numbersV1CreateEmbeddedSessionResponseInternalSchema },
        errorFactory:
          NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionError,
      },
      options,
    );
  }
}

export namespace NumbersV1SenderIdRegistrationEmbeddedSession {
  export type CreateSenderIdRegistrationEmbeddedSessionRequest = {
    /** The unique identifier of the registration (BU-prefixed). */
    bundleSid: string;
    body: NumbersV1CreateEmbeddedSessionRequest;
  };

  export const createSenderIdRegistrationEmbeddedSessionRequestSchema: Schema<CreateSenderIdRegistrationEmbeddedSessionRequest> =
    s.lazySchema(() =>
      s.object<CreateSenderIdRegistrationEmbeddedSessionRequest>({
        bundleSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        body: numbersV1CreateEmbeddedSessionRequestSchema,
      }),
    );

  export class CreateSenderIdRegistrationEmbeddedSessionError extends ApiError {
    declare readonly payload:
      | Declared<
          "v1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession",
          V1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession
        >
      | Declared<
          "v1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession",
          V1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession
        >
      | Declared<
          "v1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession",
          V1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession
        >
      | Declared<
          "v1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession",
          V1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSenderIdRegistrationEmbeddedSessionError> = [
      {
        on: 400,
        kind: "v1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession",
        decode: {
          kind: "json",
          schema:
            v1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
        },
      },
      {
        on: 404,
        kind: "v1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession",
        decode: {
          kind: "json",
          schema:
            v1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
        },
      },
      {
        on: 409,
        kind: "v1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession",
        decode: {
          kind: "json",
          schema:
            v1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
        },
      },
      {
        on: 500,
        kind: "v1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession",
        decode: {
          kind: "json",
          schema:
            v1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSessionSchema,
        },
      },
    ];
  }
}

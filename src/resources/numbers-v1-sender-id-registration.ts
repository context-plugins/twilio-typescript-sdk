import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  numbersV1CreateEmbeddedRegistrationRequestInternalSchema,
  type NumbersV1CreateEmbeddedRegistrationRequest,
} from "../models/numbers-v1-create-embedded-registration-request.js";
import {
  numbersV1CreateEmbeddedRegistrationResponseInternalSchema,
  type NumbersV1CreateEmbeddedRegistrationResponse,
} from "../models/numbers-v1-create-embedded-registration-response.js";
import {
  v1SenderIdRegistrations400ErrorCreateSenderIdRegistrationSchema,
  type V1SenderIdRegistrations400ErrorCreateSenderIdRegistration,
} from "../models/v1-sender-id-registrations400-error-create-sender-id-registration.js";
import {
  v1SenderIdRegistrations500ErrorCreateSenderIdRegistrationSchema,
  type V1SenderIdRegistrations500ErrorCreateSenderIdRegistration,
} from "../models/v1-sender-id-registrations500-error-create-sender-id-registration.js";
import type { Servers } from "../servers.js";

export class NumbersV1SenderIdRegistration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Sender ID Registration
   *
   * @remarks
   * Creates a new sender ID registration and initializes an embedded Persona inquiry session.
   * Returns registration details and embedded session credentials for rendering the Compliance
   * Embeddable UI.
   *
   * @returns Created
   *
   * @throws {@link NumbersV1SenderIdRegistration.CreateSenderIdRegistrationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSenderIdRegistration(
    request: NumbersV1SenderIdRegistration.CreateSenderIdRegistrationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    NumbersV1CreateEmbeddedRegistrationResponse,
    NumbersV1SenderIdRegistration.CreateSenderIdRegistrationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioNumbers("/v1/SenderIdRegistrations"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: numbersV1CreateEmbeddedRegistrationRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: numbersV1CreateEmbeddedRegistrationResponseInternalSchema },
        errorFactory: NumbersV1SenderIdRegistration.CreateSenderIdRegistrationError,
      },
      options,
    );
  }
}

export namespace NumbersV1SenderIdRegistration {
  export type CreateSenderIdRegistrationRequest = {
    body: NumbersV1CreateEmbeddedRegistrationRequest;
  };

  export class CreateSenderIdRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<
          "v1SenderIdRegistrations400ErrorCreateSenderIdRegistration",
          V1SenderIdRegistrations400ErrorCreateSenderIdRegistration
        >
      | Declared<
          "v1SenderIdRegistrations500ErrorCreateSenderIdRegistration",
          V1SenderIdRegistrations500ErrorCreateSenderIdRegistration
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSenderIdRegistrationError> = [
      {
        on: 400,
        kind: "v1SenderIdRegistrations400ErrorCreateSenderIdRegistration",
        decode: { kind: "json", schema: v1SenderIdRegistrations400ErrorCreateSenderIdRegistrationSchema },
      },
      {
        on: 500,
        kind: "v1SenderIdRegistrations500ErrorCreateSenderIdRegistration",
        decode: { kind: "json", schema: v1SenderIdRegistrations500ErrorCreateSenderIdRegistrationSchema },
      },
    ];
  }
}

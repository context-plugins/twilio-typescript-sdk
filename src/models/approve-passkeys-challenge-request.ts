import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticatorAttachmentApprovePasskeysChallengeRequestSchema,
  type AuthenticatorAttachmentApprovePasskeysChallengeRequest,
} from "./authenticator-attachment-approve-passkeys-challenge-request.js";
import {
  responseApprovePasskeysChallengeRequestSchema,
  type ResponseApprovePasskeysChallengeRequest,
} from "./response-approve-passkeys-challenge-request.js";
import {
  TypeApprovePasskeysChallengeRequest,
  typeApprovePasskeysChallengeRequestSchema,
} from "./type-approve-passkeys-challenge-request.js";

export type ApprovePasskeysChallengeRequest = {
  /** A [base64url](https://base64.guru/standards/base64url) encoded representation of `rawId`. */
  id: string;
  /** The globally unique identifier for this `PublicKeyCredential`. */
  rawId: string;
  /**
   * A string that indicates the mechanism by which the WebAuthn implementation is attached to the
   * authenticator at the time the associated `navigator.credentials.create()` or
   * `navigator.credentials.get()` call completes.
   */
  authenticatorAttachment: AuthenticatorAttachmentApprovePasskeysChallengeRequest;
  /**
   * The valid credential types supported by the API. The values of this enumeration are used for
   * versioning the `AuthenticatorAssertion` and `AuthenticatorAttestation` structures according to
   * the type of the authenticator.
   *
   * @default TypeApprovePasskeysChallengeRequest.PublicKey
   */
  type?: TypeApprovePasskeysChallengeRequest;
  /**
   * The result of a WebAuthn authentication via a `navigator.credentials.get()` request, as
   * specified in
   * [AuthenticatorAttestationResponse](https://developer.mozilla.org/en-US/docs/Web/API/AuthenticatorAttestationResponse).
   */
  response: ResponseApprovePasskeysChallengeRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvePasskeysChallengeRequestSchema: Schema<ApprovePasskeysChallengeRequest> =
  s.object<ApprovePasskeysChallengeRequest>(
    {
      id: s.string(),
      rawId: s.string(),
      authenticatorAttachment: authenticatorAttachmentApprovePasskeysChallengeRequestSchema,
      type: s.defaulted(
        typeApprovePasskeysChallengeRequestSchema,
        TypeApprovePasskeysChallengeRequest.PublicKey,
      ),
      response: responseApprovePasskeysChallengeRequestSchema,
    },
    { additionalProperties: s.json() },
  );

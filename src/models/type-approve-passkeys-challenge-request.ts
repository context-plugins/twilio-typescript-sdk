import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The valid credential types supported by the API. The values of this enumeration are used for
 * versioning the `AuthenticatorAssertion` and `AuthenticatorAttestation` structures according to
 * the type of the authenticator.
 */
export const TypeApprovePasskeysChallengeRequest = {
  PublicKey: "public-key",
} as const;
export type TypeApprovePasskeysChallengeRequest =
  | (typeof TypeApprovePasskeysChallengeRequest)[keyof typeof TypeApprovePasskeysChallengeRequest]
  | (string & {});

export const typeApprovePasskeysChallengeRequestSchema: EnumSchema<TypeApprovePasskeysChallengeRequest> =
  s.enumOf<TypeApprovePasskeysChallengeRequest>(TypeApprovePasskeysChallengeRequest);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A string that indicates the mechanism by which the WebAuthn implementation is attached to the
 * authenticator at the time the associated `navigator.credentials.create()` or
 * `navigator.credentials.get()` call completes.
 */
export const AuthenticatorAttachmentApprovePasskeysChallengeRequest = {
  Platform: "platform",
  CrossPlatform: "cross-platform",
} as const;
export type AuthenticatorAttachmentApprovePasskeysChallengeRequest =
  | (typeof AuthenticatorAttachmentApprovePasskeysChallengeRequest)[keyof typeof AuthenticatorAttachmentApprovePasskeysChallengeRequest]
  | (string & {});

export const authenticatorAttachmentApprovePasskeysChallengeRequestSchema: EnumSchema<AuthenticatorAttachmentApprovePasskeysChallengeRequest> =
  s.enumOf<AuthenticatorAttachmentApprovePasskeysChallengeRequest>(
    AuthenticatorAttachmentApprovePasskeysChallengeRequest,
  );

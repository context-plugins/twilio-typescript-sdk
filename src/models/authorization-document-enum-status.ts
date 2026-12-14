import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the authorization document. Can be: `opened`, `signing`, `signed`, `canceled`, or
 * `failed`.
 */
export const AuthorizationDocumentEnumStatus = {
  Opened: "opened",
  Signing: "signing",
  Signed: "signed",
  Canceled: "canceled",
  Failed: "failed",
} as const;
export type AuthorizationDocumentEnumStatus =
  | (typeof AuthorizationDocumentEnumStatus)[keyof typeof AuthorizationDocumentEnumStatus]
  | (string & {});

export const authorizationDocumentEnumStatusSchema: EnumSchema<AuthorizationDocumentEnumStatus> =
  s.enumOf<AuthorizationDocumentEnumStatus>(AuthorizationDocumentEnumStatus);

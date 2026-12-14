import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticatorAttachmentConfigSchema,
  type AuthenticatorAttachmentConfig,
} from "./authenticator-attachment-config.js";
import { discoverableCredentialsSchema, type DiscoverableCredentials } from "./discoverable-credentials.js";
import { relyingPartySchema, type RelyingParty } from "./relying-party.js";
import { userVerificationSchema, type UserVerification } from "./user-verification.js";

export type Config = {
  /** Contains the information of the party requesting the user for authentication */
  relyingParty?: RelyingParty;
  authenticatorAttachment?: AuthenticatorAttachmentConfig;
  discoverableCredentials?: DiscoverableCredentials;
  userVerification?: UserVerification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configSchema: Schema<Config> = s.object<Config>(
  {
    relyingParty: s.optional(s.lazy(() => relyingPartySchema)),
    authenticatorAttachment: s.optional(s.lazy(() => authenticatorAttachmentConfigSchema)),
    discoverableCredentials: s.optional(s.lazy(() => discoverableCredentialsSchema)),
    userVerification: s.optional(s.lazy(() => userVerificationSchema)),
    _keysMap: {
      relyingParty: "relying_party",
      authenticatorAttachment: "authenticator_attachment",
      discoverableCredentials: "discoverable_credentials",
      userVerification: "user_verification",
    },
  },
  { additionalProperties: s.json() },
);

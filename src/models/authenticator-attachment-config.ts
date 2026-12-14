import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuthenticatorAttachmentConfig = {
  Platform: "platform",
  CrossPlatform: "cross-platform",
  Any: "any",
} as const;
export type AuthenticatorAttachmentConfig =
  | (typeof AuthenticatorAttachmentConfig)[keyof typeof AuthenticatorAttachmentConfig]
  | (string & {});

export const authenticatorAttachmentConfigSchema: EnumSchema<AuthenticatorAttachmentConfig> =
  s.enumOf<AuthenticatorAttachmentConfig>(AuthenticatorAttachmentConfig);

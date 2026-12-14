import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { basicAuthCredentialsFromEnvironment } from "./core/auth/credentials.js";
import { basicAuth } from "./core/auth/schemes.js";

export type AuthSchemes = {
  readonly accountSidAuthToken: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    accountSidAuthToken: basicAuth(
      "accountSidAuthToken",
      options.accountSidAuthToken ??
        basicAuthCredentialsFromEnvironment({
          username: "TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_USERNAME",
          password: "TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_PASSWORD",
        }),
    ),
  };
}

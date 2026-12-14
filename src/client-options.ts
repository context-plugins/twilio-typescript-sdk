import type { BasicAuthCredentials } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * This API uses [basic
   * authentication](https://www.twilio.com/docs/glossary/what-is-basic-authentication). Use an [API
   * key](https://www.twilio.com/docs/iam/api-keys) as the username and the API key secret as the
   * password. You can also use your account SID and auth token, but limit their use to local
   * testing.
   *
   * @remarks
   * Unset, it is read from `TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_USERNAME` and
   * `TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_PASSWORD`.
   */
  readonly accountSidAuthToken?: BasicAuthCredentials | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    default?: {
      baseUrl?: string;
    };
    defaultTwilioMessaging?: {
      baseUrl?: string;
    };
    defaultTwilioContent?: {
      baseUrl?: string;
    };
    defaultTwilioVerify?: {
      baseUrl?: string;
    };
    defaultTwilioLookups?: {
      baseUrl?: string;
    };
    defaultTwilioNumbers?: {
      baseUrl?: string;
    };
    defaultTwilioVideo?: {
      baseUrl?: string;
    };
    defaultTwilioConversations?: {
      baseUrl?: string;
    };
    defaultTwilioTaskrouter?: {
      baseUrl?: string;
    };
    defaultTwilioTrusthub?: {
      baseUrl?: string;
    };
    defaultTwilioProxy?: {
      baseUrl?: string;
    };
    defaultTwilioStudio?: {
      baseUrl?: string;
    };
    defaultTwilioSync?: {
      baseUrl?: string;
    };
    defaultTwilioFlex?: {
      baseUrl?: string;
    };
    defaultTwilioInsights?: {
      baseUrl?: string;
    };
  };
};

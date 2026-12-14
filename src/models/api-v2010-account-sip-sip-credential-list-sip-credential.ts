import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountSipSipCredentialListSipCredential = {
  /** A 34 character string that uniquely identifies this resource. */
  sid?: string | null;
  /** The unique id of the Account that is responsible for this resource. */
  accountSid?: string | null;
  /** The unique id that identifies the credential list that includes this credential. */
  credentialListSid?: string | null;
  /** The username for this credential. */
  username?: string | null;
  /**
   * The date that this resource was created, given as GMT in [RFC
   * 2822](https://www.php.net/manual/en/class.datetime.php#datetime.constants.rfc2822) format.
   */
  dateCreated?: string | null;
  /**
   * The date that this resource was last updated, given as GMT in [RFC
   * 2822](https://www.php.net/manual/en/class.datetime.php#datetime.constants.rfc2822) format.
   */
  dateUpdated?: string | null;
  /** The URI for this resource, relative to `https://api.twilio.com` */
  uri?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountSipSipCredentialListSipCredentialProperties: s.Shape<ApiV2010AccountSipSipCredentialListSipCredential> =
  {
    sid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    credentialListSid: s.optionalNullable(s.string()),
    username: s.optionalNullable(s.string()),
    dateCreated: s.optionalNullable(s.string()),
    dateUpdated: s.optionalNullable(s.string()),
    uri: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      credentialListSid: "credential_list_sid",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
    },
  };

export const apiV2010AccountSipSipCredentialListSipCredentialInternalSchema: Schema<ApiV2010AccountSipSipCredentialListSipCredential> =
  s.object<ApiV2010AccountSipSipCredentialListSipCredential>(
    apiV2010AccountSipSipCredentialListSipCredentialProperties,
    { additionalProperties: s.json() },
  );

export const apiV2010AccountSipSipCredentialListSipCredentialSchema: Schema<ApiV2010AccountSipSipCredentialListSipCredential> =
  s.lazySchema(() =>
    s.object<ApiV2010AccountSipSipCredentialListSipCredential>(
      {
        ...apiV2010AccountSipSipCredentialListSipCredentialProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CR[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        credentialListSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CL[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

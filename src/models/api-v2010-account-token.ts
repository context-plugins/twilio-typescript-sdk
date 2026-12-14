import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iceServerSchema, type IceServer } from "./ice-server.js";

export type ApiV2010AccountToken = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Token
   * resource.
   */
  accountSid?: string | null;
  /**
   * The date and time in GMT that the resource was created specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateCreated?: string | null;
  /**
   * The date and time in GMT that the resource was last updated specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: string | null;
  /** An array representing the ephemeral credentials and the STUN and TURN server URIs. */
  iceServers?: IceServer[] | null;
  /** The temporary password that the username will use when authenticating with Twilio. */
  password?: string | null;
  /** The duration in seconds for which the username and password are valid. */
  ttl?: string | null;
  /** The temporary username that uniquely identifies a Token. */
  username?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountTokenProperties: s.Shape<ApiV2010AccountToken> = {
  accountSid: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.string()),
  dateUpdated: s.optionalNullable(s.string()),
  iceServers: s.optionalNullable(s.array(s.lazy(() => iceServerSchema))),
  password: s.optionalNullable(s.string()),
  ttl: s.optionalNullable(s.string()),
  username: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    iceServers: "ice_servers",
  },
};

export const apiV2010AccountTokenInternalSchema: Schema<ApiV2010AccountToken> =
  s.object<ApiV2010AccountToken>(apiV2010AccountTokenProperties, { additionalProperties: s.json() });

export const apiV2010AccountTokenSchema: Schema<ApiV2010AccountToken> = s.lazySchema(() =>
  s.object<ApiV2010AccountToken>(
    {
      ...apiV2010AccountTokenProperties,
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

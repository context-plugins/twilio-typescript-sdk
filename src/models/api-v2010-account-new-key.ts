import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountNewKey = {
  /**
   * The unique string that that we created to identify the NewKey resource. You will use this as
   * the basic-auth `user` when authenticating to the API.
   */
  sid?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
  /**
   * The date and time in GMT that the API Key was created specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateCreated?: string | null;
  /**
   * The date and time in GMT that the new API Key was last updated specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: string | null;
  /**
   * The secret your application uses to sign Access Tokens and to authenticate to the REST API (you
   * will use this as the basic-auth `password`). **Note that for security reasons, this field is
   * ONLY returned when the API Key is first created.**
   */
  secret?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountNewKeyProperties: s.Shape<ApiV2010AccountNewKey> = {
  sid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.string()),
  dateUpdated: s.optionalNullable(s.string()),
  secret: s.optionalNullable(s.string()),
  _keysMap: {
    friendlyName: "friendly_name",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const apiV2010AccountNewKeyInternalSchema: Schema<ApiV2010AccountNewKey> =
  s.object<ApiV2010AccountNewKey>(apiV2010AccountNewKeyProperties, { additionalProperties: s.json() });

export const apiV2010AccountNewKeySchema: Schema<ApiV2010AccountNewKey> = s.lazySchema(() =>
  s.object<ApiV2010AccountNewKey>(
    {
      ...apiV2010AccountNewKeyProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SK[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

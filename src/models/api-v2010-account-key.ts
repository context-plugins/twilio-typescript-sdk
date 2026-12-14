import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountKey = {
  /** The unique string that that we created to identify the Key resource. */
  sid?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountKeyProperties: s.Shape<ApiV2010AccountKey> = {
  sid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.string()),
  dateUpdated: s.optionalNullable(s.string()),
  _keysMap: {
    friendlyName: "friendly_name",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const apiV2010AccountKeyInternalSchema: Schema<ApiV2010AccountKey> = s.object<ApiV2010AccountKey>(
  apiV2010AccountKeyProperties,
  { additionalProperties: s.json() },
);

export const apiV2010AccountKeySchema: Schema<ApiV2010AccountKey> = s.lazySchema(() =>
  s.object<ApiV2010AccountKey>(
    {
      ...apiV2010AccountKeyProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SK[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountSigningKey = {
  sid?: string | null;
  friendlyName?: string | null;
  dateCreated?: string | null;
  dateUpdated?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountSigningKeyProperties: s.Shape<ApiV2010AccountSigningKey> = {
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

export const apiV2010AccountSigningKeyInternalSchema: Schema<ApiV2010AccountSigningKey> =
  s.object<ApiV2010AccountSigningKey>(apiV2010AccountSigningKeyProperties, {
    additionalProperties: s.json(),
  });

export const apiV2010AccountSigningKeySchema: Schema<ApiV2010AccountSigningKey> = s.lazySchema(() =>
  s.object<ApiV2010AccountSigningKey>(
    {
      ...apiV2010AccountSigningKeyProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SK[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyncV1ServiceSyncMap = {
  /** The unique string that we created to identify the Sync Map resource. */
  sid?: string | null;
  /**
   * An application-defined string that uniquely identifies the resource. It can be used in place of
   * the resource's `sid` in the URL to address the resource.
   */
  uniqueName?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Sync Map
   * resource.
   */
  accountSid?: string | null;
  /**
   * The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) the resource is
   * associated with.
   */
  serviceSid?: string | null;
  /** The absolute URL of the Sync Map resource. */
  url?: string | null;
  /** The URLs of the Sync Map's nested resources. */
  links?: Record<string, unknown> | null;
  /** The current revision of the Sync Map, represented as a string. */
  revision?: string | null;
  /**
   * The date and time in GMT when the Sync Map expires and will be deleted, specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format. If the Sync Map does not expire, this
   * value is `null`. The Sync Map might not be deleted immediately after it expires.
   */
  dateExpires?: Date | null;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /**
   * The date and time in GMT when the resource was last updated specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /**
   * The identity of the Sync Map's creator. If the Sync Map is created from the client SDK, the
   * value matches the Access Token's `identity` field. If the Sync Map was created from the REST
   * API, the value is `system`.
   */
  createdBy?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const syncV1ServiceSyncMapProperties: s.Shape<SyncV1ServiceSyncMap> = {
  sid: s.optionalNullable(s.string()),
  uniqueName: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  serviceSid: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  links: s.optionalNullable(s.record(s.string(), s.unknown())),
  revision: s.optionalNullable(s.string()),
  dateExpires: s.optionalNullable(s.dateTime()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  _keysMap: {
    uniqueName: "unique_name",
    accountSid: "account_sid",
    serviceSid: "service_sid",
    dateExpires: "date_expires",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    createdBy: "created_by",
  },
};

export const syncV1ServiceSyncMapInternalSchema: Schema<SyncV1ServiceSyncMap> =
  s.object<SyncV1ServiceSyncMap>(syncV1ServiceSyncMapProperties, { additionalProperties: s.json() });

export const syncV1ServiceSyncMapSchema: Schema<SyncV1ServiceSyncMap> = s.lazySchema(() =>
  s.object<SyncV1ServiceSyncMap>(
    {
      ...syncV1ServiceSyncMapProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MP[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      serviceSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IS[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

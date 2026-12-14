import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncListSyncListPermissionInternalSchema,
  syncV1ServiceSyncListSyncListPermissionSchema,
  type SyncV1ServiceSyncListSyncListPermission,
} from "./sync-v1-service-sync-list-sync-list-permission.js";

export type ListSyncListPermissionResponse = {
  permissions?: SyncV1ServiceSyncListSyncListPermission[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncListPermissionResponseProperties: s.Shape<ListSyncListPermissionResponse> = {
  permissions: s.optional(s.array(s.lazy(() => syncV1ServiceSyncListSyncListPermissionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncListPermissionResponseInternalSchema: Schema<ListSyncListPermissionResponse> =
  s.object<ListSyncListPermissionResponse>(listSyncListPermissionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSyncListPermissionResponseSchema: Schema<ListSyncListPermissionResponse> = s.lazySchema(() =>
  s.object<ListSyncListPermissionResponse>(
    {
      ...listSyncListPermissionResponseProperties,
      permissions: s.optional(s.array(s.lazy(() => syncV1ServiceSyncListSyncListPermissionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

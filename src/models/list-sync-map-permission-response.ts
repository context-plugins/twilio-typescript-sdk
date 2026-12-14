import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncMapSyncMapPermissionInternalSchema,
  syncV1ServiceSyncMapSyncMapPermissionSchema,
  type SyncV1ServiceSyncMapSyncMapPermission,
} from "./sync-v1-service-sync-map-sync-map-permission.js";

export type ListSyncMapPermissionResponse = {
  permissions?: SyncV1ServiceSyncMapSyncMapPermission[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncMapPermissionResponseProperties: s.Shape<ListSyncMapPermissionResponse> = {
  permissions: s.optional(s.array(s.lazy(() => syncV1ServiceSyncMapSyncMapPermissionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncMapPermissionResponseInternalSchema: Schema<ListSyncMapPermissionResponse> =
  s.object<ListSyncMapPermissionResponse>(listSyncMapPermissionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSyncMapPermissionResponseSchema: Schema<ListSyncMapPermissionResponse> = s.lazySchema(() =>
  s.object<ListSyncMapPermissionResponse>(
    {
      ...listSyncMapPermissionResponseProperties,
      permissions: s.optional(s.array(s.lazy(() => syncV1ServiceSyncMapSyncMapPermissionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

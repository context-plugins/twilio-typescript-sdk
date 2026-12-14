import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceDocumentDocumentPermissionInternalSchema,
  syncV1ServiceDocumentDocumentPermissionSchema,
  type SyncV1ServiceDocumentDocumentPermission,
} from "./sync-v1-service-document-document-permission.js";

export type ListDocumentPermissionResponse = {
  permissions?: SyncV1ServiceDocumentDocumentPermission[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDocumentPermissionResponseProperties: s.Shape<ListDocumentPermissionResponse> = {
  permissions: s.optional(s.array(s.lazy(() => syncV1ServiceDocumentDocumentPermissionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listDocumentPermissionResponseInternalSchema: Schema<ListDocumentPermissionResponse> =
  s.object<ListDocumentPermissionResponse>(listDocumentPermissionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listDocumentPermissionResponseSchema: Schema<ListDocumentPermissionResponse> = s.lazySchema(() =>
  s.object<ListDocumentPermissionResponse>(
    {
      ...listDocumentPermissionResponseProperties,
      permissions: s.optional(s.array(s.lazy(() => syncV1ServiceDocumentDocumentPermissionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

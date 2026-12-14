import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncMapSyncMapItemInternalSchema,
  syncV1ServiceSyncMapSyncMapItemSchema,
  type SyncV1ServiceSyncMapSyncMapItem,
} from "./sync-v1-service-sync-map-sync-map-item.js";

export type ListSyncMapItemResponse = {
  items?: SyncV1ServiceSyncMapSyncMapItem[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncMapItemResponseProperties: s.Shape<ListSyncMapItemResponse> = {
  items: s.optional(s.array(s.lazy(() => syncV1ServiceSyncMapSyncMapItemInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncMapItemResponseInternalSchema: Schema<ListSyncMapItemResponse> =
  s.object<ListSyncMapItemResponse>(listSyncMapItemResponseProperties, { additionalProperties: s.json() });

export const listSyncMapItemResponseSchema: Schema<ListSyncMapItemResponse> = s.lazySchema(() =>
  s.object<ListSyncMapItemResponse>(
    {
      ...listSyncMapItemResponseProperties,
      items: s.optional(s.array(s.lazy(() => syncV1ServiceSyncMapSyncMapItemSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

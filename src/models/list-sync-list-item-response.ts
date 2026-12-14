import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncListSyncListItemInternalSchema,
  syncV1ServiceSyncListSyncListItemSchema,
  type SyncV1ServiceSyncListSyncListItem,
} from "./sync-v1-service-sync-list-sync-list-item.js";

export type ListSyncListItemResponse = {
  items?: SyncV1ServiceSyncListSyncListItem[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncListItemResponseProperties: s.Shape<ListSyncListItemResponse> = {
  items: s.optional(s.array(s.lazy(() => syncV1ServiceSyncListSyncListItemInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncListItemResponseInternalSchema: Schema<ListSyncListItemResponse> =
  s.object<ListSyncListItemResponse>(listSyncListItemResponseProperties, { additionalProperties: s.json() });

export const listSyncListItemResponseSchema: Schema<ListSyncListItemResponse> = s.lazySchema(() =>
  s.object<ListSyncListItemResponse>(
    {
      ...listSyncListItemResponseProperties,
      items: s.optional(s.array(s.lazy(() => syncV1ServiceSyncListSyncListItemSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

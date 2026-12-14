import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncListInternalSchema,
  syncV1ServiceSyncListSchema,
  type SyncV1ServiceSyncList,
} from "./sync-v1-service-sync-list.js";

export type ListSyncListResponse = {
  lists?: SyncV1ServiceSyncList[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncListResponseProperties: s.Shape<ListSyncListResponse> = {
  lists: s.optional(s.array(s.lazy(() => syncV1ServiceSyncListInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncListResponseInternalSchema: Schema<ListSyncListResponse> =
  s.object<ListSyncListResponse>(listSyncListResponseProperties, { additionalProperties: s.json() });

export const listSyncListResponseSchema: Schema<ListSyncListResponse> = s.lazySchema(() =>
  s.object<ListSyncListResponse>(
    {
      ...listSyncListResponseProperties,
      lists: s.optional(s.array(s.lazy(() => syncV1ServiceSyncListSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

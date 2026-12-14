import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncMapInternalSchema,
  syncV1ServiceSyncMapSchema,
  type SyncV1ServiceSyncMap,
} from "./sync-v1-service-sync-map.js";

export type ListSyncMapResponse = {
  maps?: SyncV1ServiceSyncMap[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncMapResponseProperties: s.Shape<ListSyncMapResponse> = {
  maps: s.optional(s.array(s.lazy(() => syncV1ServiceSyncMapInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncMapResponseInternalSchema: Schema<ListSyncMapResponse> = s.object<ListSyncMapResponse>(
  listSyncMapResponseProperties,
  { additionalProperties: s.json() },
);

export const listSyncMapResponseSchema: Schema<ListSyncMapResponse> = s.lazySchema(() =>
  s.object<ListSyncMapResponse>(
    {
      ...listSyncMapResponseProperties,
      maps: s.optional(s.array(s.lazy(() => syncV1ServiceSyncMapSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

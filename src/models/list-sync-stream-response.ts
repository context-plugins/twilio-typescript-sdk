import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceSyncStreamInternalSchema,
  syncV1ServiceSyncStreamSchema,
  type SyncV1ServiceSyncStream,
} from "./sync-v1-service-sync-stream.js";

export type ListSyncStreamResponse = {
  streams?: SyncV1ServiceSyncStream[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSyncStreamResponseProperties: s.Shape<ListSyncStreamResponse> = {
  streams: s.optional(s.array(s.lazy(() => syncV1ServiceSyncStreamInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSyncStreamResponseInternalSchema: Schema<ListSyncStreamResponse> =
  s.object<ListSyncStreamResponse>(listSyncStreamResponseProperties, { additionalProperties: s.json() });

export const listSyncStreamResponseSchema: Schema<ListSyncStreamResponse> = s.lazySchema(() =>
  s.object<ListSyncStreamResponse>(
    {
      ...listSyncStreamResponseProperties,
      streams: s.optional(s.array(s.lazy(() => syncV1ServiceSyncStreamSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

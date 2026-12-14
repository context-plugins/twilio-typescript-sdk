import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import { syncV1ServiceInternalSchema, syncV1ServiceSchema, type SyncV1Service } from "./sync-v1-service.js";

export type ListServiceResponseTwilioSync = {
  services?: SyncV1Service[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceResponseTwilioSyncProperties: s.Shape<ListServiceResponseTwilioSync> = {
  services: s.optional(s.array(s.lazy(() => syncV1ServiceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceResponseTwilioSyncInternalSchema: Schema<ListServiceResponseTwilioSync> =
  s.object<ListServiceResponseTwilioSync>(listServiceResponseTwilioSyncProperties, {
    additionalProperties: s.json(),
  });

export const listServiceResponseTwilioSyncSchema: Schema<ListServiceResponseTwilioSync> = s.lazySchema(() =>
  s.object<ListServiceResponseTwilioSync>(
    {
      ...listServiceResponseTwilioSyncProperties,
      services: s.optional(s.array(s.lazy(() => syncV1ServiceSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

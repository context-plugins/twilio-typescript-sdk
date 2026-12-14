import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1ServiceInternalSchema,
  messagingV1ServiceSchema,
  type MessagingV1Service,
} from "./messaging-v1-service.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceResponse = {
  services?: MessagingV1Service[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceResponseProperties: s.Shape<ListServiceResponse> = {
  services: s.optional(s.array(s.lazy(() => messagingV1ServiceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceResponseInternalSchema: Schema<ListServiceResponse> = s.object<ListServiceResponse>(
  listServiceResponseProperties,
  { additionalProperties: s.json() },
);

export const listServiceResponseSchema: Schema<ListServiceResponse> = s.lazySchema(() =>
  s.object<ListServiceResponse>(
    {
      ...listServiceResponseProperties,
      services: s.optional(s.array(s.lazy(() => messagingV1ServiceSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

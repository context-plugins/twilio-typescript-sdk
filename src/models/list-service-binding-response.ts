import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceBindingInternalSchema,
  conversationsV1ServiceServiceBindingSchema,
  type ConversationsV1ServiceServiceBinding,
} from "./conversations-v1-service-service-binding.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceBindingResponse = {
  bindings?: ConversationsV1ServiceServiceBinding[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceBindingResponseProperties: s.Shape<ListServiceBindingResponse> = {
  bindings: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceBindingInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceBindingResponseInternalSchema: Schema<ListServiceBindingResponse> =
  s.object<ListServiceBindingResponse>(listServiceBindingResponseProperties, {
    additionalProperties: s.json(),
  });

export const listServiceBindingResponseSchema: Schema<ListServiceBindingResponse> = s.lazySchema(() =>
  s.object<ListServiceBindingResponse>(
    {
      ...listServiceBindingResponseProperties,
      bindings: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceBindingSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1BrandRegistrationsInternalSchema,
  messagingV1BrandRegistrationsSchema,
  type MessagingV1BrandRegistrations,
} from "./messaging-v1-brand-registrations.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListBrandRegistrationsResponse = {
  data?: MessagingV1BrandRegistrations[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listBrandRegistrationsResponseProperties: s.Shape<ListBrandRegistrationsResponse> = {
  data: s.optional(s.array(s.lazy(() => messagingV1BrandRegistrationsInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listBrandRegistrationsResponseInternalSchema: Schema<ListBrandRegistrationsResponse> =
  s.object<ListBrandRegistrationsResponse>(listBrandRegistrationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listBrandRegistrationsResponseSchema: Schema<ListBrandRegistrationsResponse> = s.lazySchema(() =>
  s.object<ListBrandRegistrationsResponse>(
    {
      ...listBrandRegistrationsResponseProperties,
      data: s.optional(s.array(s.lazy(() => messagingV1BrandRegistrationsSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

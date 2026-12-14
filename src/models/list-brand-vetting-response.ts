import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1BrandRegistrationsBrandVettingInternalSchema,
  messagingV1BrandRegistrationsBrandVettingSchema,
  type MessagingV1BrandRegistrationsBrandVetting,
} from "./messaging-v1-brand-registrations-brand-vetting.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListBrandVettingResponse = {
  data?: MessagingV1BrandRegistrationsBrandVetting[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listBrandVettingResponseProperties: s.Shape<ListBrandVettingResponse> = {
  data: s.optional(s.array(s.lazy(() => messagingV1BrandRegistrationsBrandVettingInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listBrandVettingResponseInternalSchema: Schema<ListBrandVettingResponse> =
  s.object<ListBrandVettingResponse>(listBrandVettingResponseProperties, { additionalProperties: s.json() });

export const listBrandVettingResponseSchema: Schema<ListBrandVettingResponse> = s.lazySchema(() =>
  s.object<ListBrandVettingResponse>(
    {
      ...listBrandVettingResponseProperties,
      data: s.optional(s.array(s.lazy(() => messagingV1BrandRegistrationsBrandVettingSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

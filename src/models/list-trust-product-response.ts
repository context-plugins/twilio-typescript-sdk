import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1TrustProductInternalSchema,
  trusthubV1TrustProductSchema,
  type TrusthubV1TrustProduct,
} from "./trusthub-v1-trust-product.js";

export type ListTrustProductResponse = {
  results?: TrusthubV1TrustProduct[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTrustProductResponseProperties: s.Shape<ListTrustProductResponse> = {
  results: s.optional(s.array(s.lazy(() => trusthubV1TrustProductInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listTrustProductResponseInternalSchema: Schema<ListTrustProductResponse> =
  s.object<ListTrustProductResponse>(listTrustProductResponseProperties, { additionalProperties: s.json() });

export const listTrustProductResponseSchema: Schema<ListTrustProductResponse> = s.lazySchema(() =>
  s.object<ListTrustProductResponse>(
    {
      ...listTrustProductResponseProperties,
      results: s.optional(s.array(s.lazy(() => trusthubV1TrustProductSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

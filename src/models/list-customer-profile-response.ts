import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1CustomerProfileInternalSchema,
  trusthubV1CustomerProfileSchema,
  type TrusthubV1CustomerProfile,
} from "./trusthub-v1-customer-profile.js";

export type ListCustomerProfileResponse = {
  results?: TrusthubV1CustomerProfile[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCustomerProfileResponseProperties: s.Shape<ListCustomerProfileResponse> = {
  results: s.optional(s.array(s.lazy(() => trusthubV1CustomerProfileInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listCustomerProfileResponseInternalSchema: Schema<ListCustomerProfileResponse> =
  s.object<ListCustomerProfileResponse>(listCustomerProfileResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCustomerProfileResponseSchema: Schema<ListCustomerProfileResponse> = s.lazySchema(() =>
  s.object<ListCustomerProfileResponse>(
    {
      ...listCustomerProfileResponseProperties,
      results: s.optional(s.array(s.lazy(() => trusthubV1CustomerProfileSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

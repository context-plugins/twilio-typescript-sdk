import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2HostedNumberOrderInternalSchema,
  numbersV2HostedNumberOrderSchema,
  type NumbersV2HostedNumberOrder,
} from "./numbers-v2-hosted-number-order.js";

export type ListHostedNumberOrderResponse = {
  items?: NumbersV2HostedNumberOrder[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listHostedNumberOrderResponseProperties: s.Shape<ListHostedNumberOrderResponse> = {
  items: s.optional(s.array(s.lazy(() => numbersV2HostedNumberOrderInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listHostedNumberOrderResponseInternalSchema: Schema<ListHostedNumberOrderResponse> =
  s.object<ListHostedNumberOrderResponse>(listHostedNumberOrderResponseProperties, {
    additionalProperties: s.json(),
  });

export const listHostedNumberOrderResponseSchema: Schema<ListHostedNumberOrderResponse> = s.lazySchema(() =>
  s.object<ListHostedNumberOrderResponse>(
    {
      ...listHostedNumberOrderResponseProperties,
      items: s.optional(s.array(s.lazy(() => numbersV2HostedNumberOrderSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

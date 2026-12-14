import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2AuthorizationDocumentDependentHostedNumberOrderInternalSchema,
  numbersV2AuthorizationDocumentDependentHostedNumberOrderSchema,
  type NumbersV2AuthorizationDocumentDependentHostedNumberOrder,
} from "./numbers-v2-authorization-document-dependent-hosted-number-order.js";

export type ListDependentHostedNumberOrderResponse = {
  items?: NumbersV2AuthorizationDocumentDependentHostedNumberOrder[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDependentHostedNumberOrderResponseProperties: s.Shape<ListDependentHostedNumberOrderResponse> = {
  items: s.optional(
    s.array(s.lazy(() => numbersV2AuthorizationDocumentDependentHostedNumberOrderInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listDependentHostedNumberOrderResponseInternalSchema: Schema<ListDependentHostedNumberOrderResponse> =
  s.object<ListDependentHostedNumberOrderResponse>(listDependentHostedNumberOrderResponseProperties, {
    additionalProperties: s.json(),
  });

export const listDependentHostedNumberOrderResponseSchema: Schema<ListDependentHostedNumberOrderResponse> =
  s.lazySchema(() =>
    s.object<ListDependentHostedNumberOrderResponse>(
      {
        ...listDependentHostedNumberOrderResponseProperties,
        items: s.optional(
          s.array(s.lazy(() => numbersV2AuthorizationDocumentDependentHostedNumberOrderSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

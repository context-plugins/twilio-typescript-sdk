import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1TrustProductTrustProductEntityAssignmentInternalSchema,
  trusthubV1TrustProductTrustProductEntityAssignmentSchema,
  type TrusthubV1TrustProductTrustProductEntityAssignment,
} from "./trusthub-v1-trust-product-trust-product-entity-assignment.js";

export type ListTrustProductEntityAssignmentResponse = {
  results?: TrusthubV1TrustProductTrustProductEntityAssignment[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTrustProductEntityAssignmentResponseProperties: s.Shape<ListTrustProductEntityAssignmentResponse> =
  {
    results: s.optional(
      s.array(s.lazy(() => trusthubV1TrustProductTrustProductEntityAssignmentInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listTrustProductEntityAssignmentResponseInternalSchema: Schema<ListTrustProductEntityAssignmentResponse> =
  s.object<ListTrustProductEntityAssignmentResponse>(listTrustProductEntityAssignmentResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTrustProductEntityAssignmentResponseSchema: Schema<ListTrustProductEntityAssignmentResponse> =
  s.lazySchema(() =>
    s.object<ListTrustProductEntityAssignmentResponse>(
      {
        ...listTrustProductEntityAssignmentResponseProperties,
        results: s.optional(s.array(s.lazy(() => trusthubV1TrustProductTrustProductEntityAssignmentSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

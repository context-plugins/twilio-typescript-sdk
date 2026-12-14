import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1TrustProductTrustProductChannelEndpointAssignmentInternalSchema,
  trusthubV1TrustProductTrustProductChannelEndpointAssignmentSchema,
  type TrusthubV1TrustProductTrustProductChannelEndpointAssignment,
} from "./trusthub-v1-trust-product-trust-product-channel-endpoint-assignment.js";

export type ListTrustProductChannelEndpointAssignmentResponse = {
  results?: TrusthubV1TrustProductTrustProductChannelEndpointAssignment[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTrustProductChannelEndpointAssignmentResponseProperties: s.Shape<ListTrustProductChannelEndpointAssignmentResponse> =
  {
    results: s.optional(
      s.array(s.lazy(() => trusthubV1TrustProductTrustProductChannelEndpointAssignmentInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listTrustProductChannelEndpointAssignmentResponseInternalSchema: Schema<ListTrustProductChannelEndpointAssignmentResponse> =
  s.object<ListTrustProductChannelEndpointAssignmentResponse>(
    listTrustProductChannelEndpointAssignmentResponseProperties,
    { additionalProperties: s.json() },
  );

export const listTrustProductChannelEndpointAssignmentResponseSchema: Schema<ListTrustProductChannelEndpointAssignmentResponse> =
  s.lazySchema(() =>
    s.object<ListTrustProductChannelEndpointAssignmentResponse>(
      {
        ...listTrustProductChannelEndpointAssignmentResponseProperties,
        results: s.optional(
          s.array(s.lazy(() => trusthubV1TrustProductTrustProductChannelEndpointAssignmentSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

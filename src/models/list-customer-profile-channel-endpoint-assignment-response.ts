import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1CustomerProfileCustomerProfileChannelEndpointAssignmentInternalSchema,
  trusthubV1CustomerProfileCustomerProfileChannelEndpointAssignmentSchema,
  type TrusthubV1CustomerProfileCustomerProfileChannelEndpointAssignment,
} from "./trusthub-v1-customer-profile-customer-profile-channel-endpoint-assignment.js";

export type ListCustomerProfileChannelEndpointAssignmentResponse = {
  results?: TrusthubV1CustomerProfileCustomerProfileChannelEndpointAssignment[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCustomerProfileChannelEndpointAssignmentResponseProperties: s.Shape<ListCustomerProfileChannelEndpointAssignmentResponse> =
  {
    results: s.optional(
      s.array(s.lazy(() => trusthubV1CustomerProfileCustomerProfileChannelEndpointAssignmentInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listCustomerProfileChannelEndpointAssignmentResponseInternalSchema: Schema<ListCustomerProfileChannelEndpointAssignmentResponse> =
  s.object<ListCustomerProfileChannelEndpointAssignmentResponse>(
    listCustomerProfileChannelEndpointAssignmentResponseProperties,
    { additionalProperties: s.json() },
  );

export const listCustomerProfileChannelEndpointAssignmentResponseSchema: Schema<ListCustomerProfileChannelEndpointAssignmentResponse> =
  s.lazySchema(() =>
    s.object<ListCustomerProfileChannelEndpointAssignmentResponse>(
      {
        ...listCustomerProfileChannelEndpointAssignmentResponseProperties,
        results: s.optional(
          s.array(s.lazy(() => trusthubV1CustomerProfileCustomerProfileChannelEndpointAssignmentSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

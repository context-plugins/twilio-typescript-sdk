import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1CustomerProfileCustomerProfileEntityAssignmentInternalSchema,
  trusthubV1CustomerProfileCustomerProfileEntityAssignmentSchema,
  type TrusthubV1CustomerProfileCustomerProfileEntityAssignment,
} from "./trusthub-v1-customer-profile-customer-profile-entity-assignment.js";

export type ListCustomerProfileEntityAssignmentResponse = {
  results?: TrusthubV1CustomerProfileCustomerProfileEntityAssignment[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCustomerProfileEntityAssignmentResponseProperties: s.Shape<ListCustomerProfileEntityAssignmentResponse> =
  {
    results: s.optional(
      s.array(s.lazy(() => trusthubV1CustomerProfileCustomerProfileEntityAssignmentInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listCustomerProfileEntityAssignmentResponseInternalSchema: Schema<ListCustomerProfileEntityAssignmentResponse> =
  s.object<ListCustomerProfileEntityAssignmentResponse>(
    listCustomerProfileEntityAssignmentResponseProperties,
    { additionalProperties: s.json() },
  );

export const listCustomerProfileEntityAssignmentResponseSchema: Schema<ListCustomerProfileEntityAssignmentResponse> =
  s.lazySchema(() =>
    s.object<ListCustomerProfileEntityAssignmentResponse>(
      {
        ...listCustomerProfileEntityAssignmentResponseProperties,
        results: s.optional(
          s.array(s.lazy(() => trusthubV1CustomerProfileCustomerProfileEntityAssignmentSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

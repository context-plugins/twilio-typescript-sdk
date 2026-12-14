import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1CustomerProfileCustomerProfileEvaluationInternalSchema,
  trusthubV1CustomerProfileCustomerProfileEvaluationSchema,
  type TrusthubV1CustomerProfileCustomerProfileEvaluation,
} from "./trusthub-v1-customer-profile-customer-profile-evaluation.js";

export type ListCustomerProfileEvaluationResponse = {
  results?: TrusthubV1CustomerProfileCustomerProfileEvaluation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCustomerProfileEvaluationResponseProperties: s.Shape<ListCustomerProfileEvaluationResponse> = {
  results: s.optional(
    s.array(s.lazy(() => trusthubV1CustomerProfileCustomerProfileEvaluationInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listCustomerProfileEvaluationResponseInternalSchema: Schema<ListCustomerProfileEvaluationResponse> =
  s.object<ListCustomerProfileEvaluationResponse>(listCustomerProfileEvaluationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCustomerProfileEvaluationResponseSchema: Schema<ListCustomerProfileEvaluationResponse> =
  s.lazySchema(() =>
    s.object<ListCustomerProfileEvaluationResponse>(
      {
        ...listCustomerProfileEvaluationResponseProperties,
        results: s.optional(s.array(s.lazy(() => trusthubV1CustomerProfileCustomerProfileEvaluationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1TrustProductTrustProductEvaluationInternalSchema,
  trusthubV1TrustProductTrustProductEvaluationSchema,
  type TrusthubV1TrustProductTrustProductEvaluation,
} from "./trusthub-v1-trust-product-trust-product-evaluation.js";

export type ListTrustProductEvaluationResponse = {
  results?: TrusthubV1TrustProductTrustProductEvaluation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTrustProductEvaluationResponseProperties: s.Shape<ListTrustProductEvaluationResponse> = {
  results: s.optional(s.array(s.lazy(() => trusthubV1TrustProductTrustProductEvaluationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listTrustProductEvaluationResponseInternalSchema: Schema<ListTrustProductEvaluationResponse> =
  s.object<ListTrustProductEvaluationResponse>(listTrustProductEvaluationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTrustProductEvaluationResponseSchema: Schema<ListTrustProductEvaluationResponse> =
  s.lazySchema(() =>
    s.object<ListTrustProductEvaluationResponse>(
      {
        ...listTrustProductEvaluationResponseProperties,
        results: s.optional(s.array(s.lazy(() => trusthubV1TrustProductTrustProductEvaluationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceBundleEvaluationInternalSchema,
  numbersV2RegulatoryComplianceBundleEvaluationSchema,
  type NumbersV2RegulatoryComplianceBundleEvaluation,
} from "./numbers-v2-regulatory-compliance-bundle-evaluation.js";

export type ListEvaluationResponse = {
  results?: NumbersV2RegulatoryComplianceBundleEvaluation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEvaluationResponseProperties: s.Shape<ListEvaluationResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleEvaluationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEvaluationResponseInternalSchema: Schema<ListEvaluationResponse> =
  s.object<ListEvaluationResponse>(listEvaluationResponseProperties, { additionalProperties: s.json() });

export const listEvaluationResponseSchema: Schema<ListEvaluationResponse> = s.lazySchema(() =>
  s.object<ListEvaluationResponse>(
    {
      ...listEvaluationResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleEvaluationSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

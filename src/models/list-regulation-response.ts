import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceRegulationInternalSchema,
  numbersV2RegulatoryComplianceRegulationSchema,
  type NumbersV2RegulatoryComplianceRegulation,
} from "./numbers-v2-regulatory-compliance-regulation.js";

export type ListRegulationResponse = {
  results?: NumbersV2RegulatoryComplianceRegulation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRegulationResponseProperties: s.Shape<ListRegulationResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceRegulationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRegulationResponseInternalSchema: Schema<ListRegulationResponse> =
  s.object<ListRegulationResponse>(listRegulationResponseProperties, { additionalProperties: s.json() });

export const listRegulationResponseSchema: Schema<ListRegulationResponse> = s.lazySchema(() =>
  s.object<ListRegulationResponse>(
    {
      ...listRegulationResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceRegulationSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

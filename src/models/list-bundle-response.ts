import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceBundleInternalSchema,
  numbersV2RegulatoryComplianceBundleSchema,
  type NumbersV2RegulatoryComplianceBundle,
} from "./numbers-v2-regulatory-compliance-bundle.js";

export type ListBundleResponse = {
  results?: NumbersV2RegulatoryComplianceBundle[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listBundleResponseProperties: s.Shape<ListBundleResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listBundleResponseInternalSchema: Schema<ListBundleResponse> = s.object<ListBundleResponse>(
  listBundleResponseProperties,
  { additionalProperties: s.json() },
);

export const listBundleResponseSchema: Schema<ListBundleResponse> = s.lazySchema(() =>
  s.object<ListBundleResponse>(
    {
      ...listBundleResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

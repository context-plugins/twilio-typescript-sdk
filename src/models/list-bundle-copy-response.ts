import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceBundleBundleCopyInternalSchema,
  numbersV2RegulatoryComplianceBundleBundleCopySchema,
  type NumbersV2RegulatoryComplianceBundleBundleCopy,
} from "./numbers-v2-regulatory-compliance-bundle-bundle-copy.js";

export type ListBundleCopyResponse = {
  results?: NumbersV2RegulatoryComplianceBundleBundleCopy[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listBundleCopyResponseProperties: s.Shape<ListBundleCopyResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleBundleCopyInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listBundleCopyResponseInternalSchema: Schema<ListBundleCopyResponse> =
  s.object<ListBundleCopyResponse>(listBundleCopyResponseProperties, { additionalProperties: s.json() });

export const listBundleCopyResponseSchema: Schema<ListBundleCopyResponse> = s.lazySchema(() =>
  s.object<ListBundleCopyResponse>(
    {
      ...listBundleCopyResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleBundleCopySchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

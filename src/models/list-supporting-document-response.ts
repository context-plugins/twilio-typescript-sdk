import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceSupportingDocumentInternalSchema,
  numbersV2RegulatoryComplianceSupportingDocumentSchema,
  type NumbersV2RegulatoryComplianceSupportingDocument,
} from "./numbers-v2-regulatory-compliance-supporting-document.js";

export type ListSupportingDocumentResponse = {
  results?: NumbersV2RegulatoryComplianceSupportingDocument[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSupportingDocumentResponseProperties: s.Shape<ListSupportingDocumentResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceSupportingDocumentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSupportingDocumentResponseInternalSchema: Schema<ListSupportingDocumentResponse> =
  s.object<ListSupportingDocumentResponse>(listSupportingDocumentResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSupportingDocumentResponseSchema: Schema<ListSupportingDocumentResponse> = s.lazySchema(() =>
  s.object<ListSupportingDocumentResponse>(
    {
      ...listSupportingDocumentResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceSupportingDocumentSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

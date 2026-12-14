import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceSupportingDocumentTypeInternalSchema,
  numbersV2RegulatoryComplianceSupportingDocumentTypeSchema,
  type NumbersV2RegulatoryComplianceSupportingDocumentType,
} from "./numbers-v2-regulatory-compliance-supporting-document-type.js";

export type ListSupportingDocumentTypeResponse = {
  supportingDocumentTypes?: NumbersV2RegulatoryComplianceSupportingDocumentType[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSupportingDocumentTypeResponseProperties: s.Shape<ListSupportingDocumentTypeResponse> = {
  supportingDocumentTypes: s.optional(
    s.array(s.lazy(() => numbersV2RegulatoryComplianceSupportingDocumentTypeInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    supportingDocumentTypes: "supporting_document_types",
  },
};

export const listSupportingDocumentTypeResponseInternalSchema: Schema<ListSupportingDocumentTypeResponse> =
  s.object<ListSupportingDocumentTypeResponse>(listSupportingDocumentTypeResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSupportingDocumentTypeResponseSchema: Schema<ListSupportingDocumentTypeResponse> =
  s.lazySchema(() =>
    s.object<ListSupportingDocumentTypeResponse>(
      {
        ...listSupportingDocumentTypeResponseProperties,
        supportingDocumentTypes: s.optional(
          s.array(s.lazy(() => numbersV2RegulatoryComplianceSupportingDocumentTypeSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

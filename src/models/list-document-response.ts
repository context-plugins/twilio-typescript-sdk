import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  syncV1ServiceDocumentInternalSchema,
  syncV1ServiceDocumentSchema,
  type SyncV1ServiceDocument,
} from "./sync-v1-service-document.js";

export type ListDocumentResponse = {
  documents?: SyncV1ServiceDocument[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDocumentResponseProperties: s.Shape<ListDocumentResponse> = {
  documents: s.optional(s.array(s.lazy(() => syncV1ServiceDocumentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listDocumentResponseInternalSchema: Schema<ListDocumentResponse> =
  s.object<ListDocumentResponse>(listDocumentResponseProperties, { additionalProperties: s.json() });

export const listDocumentResponseSchema: Schema<ListDocumentResponse> = s.lazySchema(() =>
  s.object<ListDocumentResponse>(
    {
      ...listDocumentResponseProperties,
      documents: s.optional(s.array(s.lazy(() => syncV1ServiceDocumentSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

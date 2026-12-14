import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2AuthorizationDocumentInternalSchema,
  numbersV2AuthorizationDocumentSchema,
  type NumbersV2AuthorizationDocument,
} from "./numbers-v2-authorization-document.js";

export type ListAuthorizationDocumentResponse = {
  items?: NumbersV2AuthorizationDocument[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuthorizationDocumentResponseProperties: s.Shape<ListAuthorizationDocumentResponse> = {
  items: s.optional(s.array(s.lazy(() => numbersV2AuthorizationDocumentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listAuthorizationDocumentResponseInternalSchema: Schema<ListAuthorizationDocumentResponse> =
  s.object<ListAuthorizationDocumentResponse>(listAuthorizationDocumentResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAuthorizationDocumentResponseSchema: Schema<ListAuthorizationDocumentResponse> =
  s.lazySchema(() =>
    s.object<ListAuthorizationDocumentResponse>(
      {
        ...listAuthorizationDocumentResponseProperties,
        items: s.optional(s.array(s.lazy(() => numbersV2AuthorizationDocumentSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

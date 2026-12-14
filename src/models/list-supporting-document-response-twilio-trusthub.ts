import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1SupportingDocumentInternalSchema,
  trusthubV1SupportingDocumentSchema,
  type TrusthubV1SupportingDocument,
} from "./trusthub-v1-supporting-document.js";

export type ListSupportingDocumentResponseTwilioTrusthub = {
  results?: TrusthubV1SupportingDocument[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSupportingDocumentResponseTwilioTrusthubProperties: s.Shape<ListSupportingDocumentResponseTwilioTrusthub> =
  {
    results: s.optional(s.array(s.lazy(() => trusthubV1SupportingDocumentInternalSchema))),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listSupportingDocumentResponseTwilioTrusthubInternalSchema: Schema<ListSupportingDocumentResponseTwilioTrusthub> =
  s.object<ListSupportingDocumentResponseTwilioTrusthub>(
    listSupportingDocumentResponseTwilioTrusthubProperties,
    { additionalProperties: s.json() },
  );

export const listSupportingDocumentResponseTwilioTrusthubSchema: Schema<ListSupportingDocumentResponseTwilioTrusthub> =
  s.lazySchema(() =>
    s.object<ListSupportingDocumentResponseTwilioTrusthub>(
      {
        ...listSupportingDocumentResponseTwilioTrusthubProperties,
        results: s.optional(s.array(s.lazy(() => trusthubV1SupportingDocumentSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

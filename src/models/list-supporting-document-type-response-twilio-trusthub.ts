import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1SupportingDocumentTypeInternalSchema,
  trusthubV1SupportingDocumentTypeSchema,
  type TrusthubV1SupportingDocumentType,
} from "./trusthub-v1-supporting-document-type.js";

export type ListSupportingDocumentTypeResponseTwilioTrusthub = {
  supportingDocumentTypes?: TrusthubV1SupportingDocumentType[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSupportingDocumentTypeResponseTwilioTrusthubProperties: s.Shape<ListSupportingDocumentTypeResponseTwilioTrusthub> =
  {
    supportingDocumentTypes: s.optional(
      s.array(s.lazy(() => trusthubV1SupportingDocumentTypeInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
    _keysMap: {
      supportingDocumentTypes: "supporting_document_types",
    },
  };

export const listSupportingDocumentTypeResponseTwilioTrusthubInternalSchema: Schema<ListSupportingDocumentTypeResponseTwilioTrusthub> =
  s.object<ListSupportingDocumentTypeResponseTwilioTrusthub>(
    listSupportingDocumentTypeResponseTwilioTrusthubProperties,
    { additionalProperties: s.json() },
  );

export const listSupportingDocumentTypeResponseTwilioTrusthubSchema: Schema<ListSupportingDocumentTypeResponseTwilioTrusthub> =
  s.lazySchema(() =>
    s.object<ListSupportingDocumentTypeResponseTwilioTrusthub>(
      {
        ...listSupportingDocumentTypeResponseTwilioTrusthubProperties,
        supportingDocumentTypes: s.optional(s.array(s.lazy(() => trusthubV1SupportingDocumentTypeSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

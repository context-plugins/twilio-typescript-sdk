import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentV1ContentInternalSchema,
  contentV1ContentSchema,
  type ContentV1Content,
} from "./content-v1-content.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListContentResponse = {
  contents?: ContentV1Content[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listContentResponseProperties: s.Shape<ListContentResponse> = {
  contents: s.optional(s.array(s.lazy(() => contentV1ContentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listContentResponseInternalSchema: Schema<ListContentResponse> = s.object<ListContentResponse>(
  listContentResponseProperties,
  { additionalProperties: s.json() },
);

export const listContentResponseSchema: Schema<ListContentResponse> = s.lazySchema(() =>
  s.object<ListContentResponse>(
    {
      ...listContentResponseProperties,
      contents: s.optional(s.array(s.lazy(() => contentV1ContentSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

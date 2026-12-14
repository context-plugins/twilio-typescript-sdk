import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentV1LegacyContentInternalSchema,
  contentV1LegacyContentSchema,
  type ContentV1LegacyContent,
} from "./content-v1-legacy-content.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListLegacyContentResponse = {
  contents?: ContentV1LegacyContent[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listLegacyContentResponseProperties: s.Shape<ListLegacyContentResponse> = {
  contents: s.optional(s.array(s.lazy(() => contentV1LegacyContentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listLegacyContentResponseInternalSchema: Schema<ListLegacyContentResponse> =
  s.object<ListLegacyContentResponse>(listLegacyContentResponseProperties, {
    additionalProperties: s.json(),
  });

export const listLegacyContentResponseSchema: Schema<ListLegacyContentResponse> = s.lazySchema(() =>
  s.object<ListLegacyContentResponse>(
    {
      ...listLegacyContentResponseProperties,
      contents: s.optional(s.array(s.lazy(() => contentV1LegacyContentSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

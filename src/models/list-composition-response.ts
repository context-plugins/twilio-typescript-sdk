import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1CompositionInternalSchema,
  videoV1CompositionSchema,
  type VideoV1Composition,
} from "./video-v1-composition.js";

export type ListCompositionResponse = {
  compositions?: VideoV1Composition[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCompositionResponseProperties: s.Shape<ListCompositionResponse> = {
  compositions: s.optional(s.array(s.lazy(() => videoV1CompositionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listCompositionResponseInternalSchema: Schema<ListCompositionResponse> =
  s.object<ListCompositionResponse>(listCompositionResponseProperties, { additionalProperties: s.json() });

export const listCompositionResponseSchema: Schema<ListCompositionResponse> = s.lazySchema(() =>
  s.object<ListCompositionResponse>(
    {
      ...listCompositionResponseProperties,
      compositions: s.optional(s.array(s.lazy(() => videoV1CompositionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

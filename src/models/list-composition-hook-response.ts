import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1CompositionHookInternalSchema,
  videoV1CompositionHookSchema,
  type VideoV1CompositionHook,
} from "./video-v1-composition-hook.js";

export type ListCompositionHookResponse = {
  compositionHooks?: VideoV1CompositionHook[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCompositionHookResponseProperties: s.Shape<ListCompositionHookResponse> = {
  compositionHooks: s.optional(s.array(s.lazy(() => videoV1CompositionHookInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    compositionHooks: "composition_hooks",
  },
};

export const listCompositionHookResponseInternalSchema: Schema<ListCompositionHookResponse> =
  s.object<ListCompositionHookResponse>(listCompositionHookResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCompositionHookResponseSchema: Schema<ListCompositionHookResponse> = s.lazySchema(() =>
  s.object<ListCompositionHookResponse>(
    {
      ...listCompositionHookResponseProperties,
      compositionHooks: s.optional(s.array(s.lazy(() => videoV1CompositionHookSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

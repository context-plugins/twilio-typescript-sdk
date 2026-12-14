import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flexV1PluginInternalSchema, flexV1PluginSchema, type FlexV1Plugin } from "./flex-v1-plugin.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListPluginResponse = {
  plugins?: FlexV1Plugin[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPluginResponseProperties: s.Shape<ListPluginResponse> = {
  plugins: s.optional(s.array(s.lazy(() => flexV1PluginInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listPluginResponseInternalSchema: Schema<ListPluginResponse> = s.object<ListPluginResponse>(
  listPluginResponseProperties,
  { additionalProperties: s.json() },
);

export const listPluginResponseSchema: Schema<ListPluginResponse> = s.lazySchema(() =>
  s.object<ListPluginResponse>(
    {
      ...listPluginResponseProperties,
      plugins: s.optional(s.array(s.lazy(() => flexV1PluginSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1PluginPluginVersionInternalSchema,
  flexV1PluginPluginVersionSchema,
  type FlexV1PluginPluginVersion,
} from "./flex-v1-plugin-plugin-version.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListPluginVersionResponse = {
  pluginVersions?: FlexV1PluginPluginVersion[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPluginVersionResponseProperties: s.Shape<ListPluginVersionResponse> = {
  pluginVersions: s.optional(s.array(s.lazy(() => flexV1PluginPluginVersionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    pluginVersions: "plugin_versions",
  },
};

export const listPluginVersionResponseInternalSchema: Schema<ListPluginVersionResponse> =
  s.object<ListPluginVersionResponse>(listPluginVersionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPluginVersionResponseSchema: Schema<ListPluginVersionResponse> = s.lazySchema(() =>
  s.object<ListPluginVersionResponse>(
    {
      ...listPluginVersionResponseProperties,
      pluginVersions: s.optional(s.array(s.lazy(() => flexV1PluginPluginVersionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

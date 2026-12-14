import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1PluginConfigurationConfiguredPluginInternalSchema,
  flexV1PluginConfigurationConfiguredPluginSchema,
  type FlexV1PluginConfigurationConfiguredPlugin,
} from "./flex-v1-plugin-configuration-configured-plugin.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConfiguredPluginResponse = {
  plugins?: FlexV1PluginConfigurationConfiguredPlugin[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConfiguredPluginResponseProperties: s.Shape<ListConfiguredPluginResponse> = {
  plugins: s.optional(s.array(s.lazy(() => flexV1PluginConfigurationConfiguredPluginInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConfiguredPluginResponseInternalSchema: Schema<ListConfiguredPluginResponse> =
  s.object<ListConfiguredPluginResponse>(listConfiguredPluginResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConfiguredPluginResponseSchema: Schema<ListConfiguredPluginResponse> = s.lazySchema(() =>
  s.object<ListConfiguredPluginResponse>(
    {
      ...listConfiguredPluginResponseProperties,
      plugins: s.optional(s.array(s.lazy(() => flexV1PluginConfigurationConfiguredPluginSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

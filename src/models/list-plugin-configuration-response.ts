import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1PluginConfigurationInternalSchema,
  flexV1PluginConfigurationSchema,
  type FlexV1PluginConfiguration,
} from "./flex-v1-plugin-configuration.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListPluginConfigurationResponse = {
  configurations?: FlexV1PluginConfiguration[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPluginConfigurationResponseProperties: s.Shape<ListPluginConfigurationResponse> = {
  configurations: s.optional(s.array(s.lazy(() => flexV1PluginConfigurationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listPluginConfigurationResponseInternalSchema: Schema<ListPluginConfigurationResponse> =
  s.object<ListPluginConfigurationResponse>(listPluginConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPluginConfigurationResponseSchema: Schema<ListPluginConfigurationResponse> = s.lazySchema(
  () =>
    s.object<ListPluginConfigurationResponse>(
      {
        ...listPluginConfigurationResponseProperties,
        configurations: s.optional(s.array(s.lazy(() => flexV1PluginConfigurationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

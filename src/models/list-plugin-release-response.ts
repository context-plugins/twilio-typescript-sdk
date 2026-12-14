import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1PluginReleaseInternalSchema,
  flexV1PluginReleaseSchema,
  type FlexV1PluginRelease,
} from "./flex-v1-plugin-release.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListPluginReleaseResponse = {
  releases?: FlexV1PluginRelease[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPluginReleaseResponseProperties: s.Shape<ListPluginReleaseResponse> = {
  releases: s.optional(s.array(s.lazy(() => flexV1PluginReleaseInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listPluginReleaseResponseInternalSchema: Schema<ListPluginReleaseResponse> =
  s.object<ListPluginReleaseResponse>(listPluginReleaseResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPluginReleaseResponseSchema: Schema<ListPluginReleaseResponse> = s.lazySchema(() =>
  s.object<ListPluginReleaseResponse>(
    {
      ...listPluginReleaseResponseProperties,
      releases: s.optional(s.array(s.lazy(() => flexV1PluginReleaseSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

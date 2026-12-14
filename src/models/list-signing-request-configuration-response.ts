import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV1SigningRequestConfigurationInternalSchema,
  numbersV1SigningRequestConfigurationSchema,
  type NumbersV1SigningRequestConfiguration,
} from "./numbers-v1-signing-request-configuration.js";

export type ListSigningRequestConfigurationResponse = {
  configurations?: NumbersV1SigningRequestConfiguration[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSigningRequestConfigurationResponseProperties: s.Shape<ListSigningRequestConfigurationResponse> = {
  configurations: s.optional(s.array(s.lazy(() => numbersV1SigningRequestConfigurationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSigningRequestConfigurationResponseInternalSchema: Schema<ListSigningRequestConfigurationResponse> =
  s.object<ListSigningRequestConfigurationResponse>(listSigningRequestConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSigningRequestConfigurationResponseSchema: Schema<ListSigningRequestConfigurationResponse> =
  s.lazySchema(() =>
    s.object<ListSigningRequestConfigurationResponse>(
      {
        ...listSigningRequestConfigurationResponseProperties,
        configurations: s.optional(s.array(s.lazy(() => numbersV1SigningRequestConfigurationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  proxyV1ServiceSessionInteractionInternalSchema,
  proxyV1ServiceSessionInteractionSchema,
  type ProxyV1ServiceSessionInteraction,
} from "./proxy-v1-service-session-interaction.js";

export type ListInteractionResponse = {
  interactions?: ProxyV1ServiceSessionInteraction[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInteractionResponseProperties: s.Shape<ListInteractionResponse> = {
  interactions: s.optional(s.array(s.lazy(() => proxyV1ServiceSessionInteractionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInteractionResponseInternalSchema: Schema<ListInteractionResponse> =
  s.object<ListInteractionResponse>(listInteractionResponseProperties, { additionalProperties: s.json() });

export const listInteractionResponseSchema: Schema<ListInteractionResponse> = s.lazySchema(() =>
  s.object<ListInteractionResponse>(
    {
      ...listInteractionResponseProperties,
      interactions: s.optional(s.array(s.lazy(() => proxyV1ServiceSessionInteractionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

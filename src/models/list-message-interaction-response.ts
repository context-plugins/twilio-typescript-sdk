import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  proxyV1ServiceSessionParticipantMessageInteractionInternalSchema,
  proxyV1ServiceSessionParticipantMessageInteractionSchema,
  type ProxyV1ServiceSessionParticipantMessageInteraction,
} from "./proxy-v1-service-session-participant-message-interaction.js";

export type ListMessageInteractionResponse = {
  interactions?: ProxyV1ServiceSessionParticipantMessageInteraction[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMessageInteractionResponseProperties: s.Shape<ListMessageInteractionResponse> = {
  interactions: s.optional(
    s.array(s.lazy(() => proxyV1ServiceSessionParticipantMessageInteractionInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listMessageInteractionResponseInternalSchema: Schema<ListMessageInteractionResponse> =
  s.object<ListMessageInteractionResponse>(listMessageInteractionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listMessageInteractionResponseSchema: Schema<ListMessageInteractionResponse> = s.lazySchema(() =>
  s.object<ListMessageInteractionResponse>(
    {
      ...listMessageInteractionResponseProperties,
      interactions: s.optional(
        s.array(s.lazy(() => proxyV1ServiceSessionParticipantMessageInteractionSchema)),
      ),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

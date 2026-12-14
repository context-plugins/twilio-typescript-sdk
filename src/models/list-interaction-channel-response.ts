import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InteractionInteractionChannelInternalSchema,
  flexV1InteractionInteractionChannelSchema,
  type FlexV1InteractionInteractionChannel,
} from "./flex-v1-interaction-interaction-channel.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInteractionChannelResponse = {
  channels?: FlexV1InteractionInteractionChannel[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInteractionChannelResponseProperties: s.Shape<ListInteractionChannelResponse> = {
  channels: s.optional(s.array(s.lazy(() => flexV1InteractionInteractionChannelInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInteractionChannelResponseInternalSchema: Schema<ListInteractionChannelResponse> =
  s.object<ListInteractionChannelResponse>(listInteractionChannelResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInteractionChannelResponseSchema: Schema<ListInteractionChannelResponse> = s.lazySchema(() =>
  s.object<ListInteractionChannelResponse>(
    {
      ...listInteractionChannelResponseProperties,
      channels: s.optional(s.array(s.lazy(() => flexV1InteractionInteractionChannelSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

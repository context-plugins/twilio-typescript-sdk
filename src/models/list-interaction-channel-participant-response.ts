import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InteractionInteractionChannelInteractionChannelParticipantInternalSchema,
  flexV1InteractionInteractionChannelInteractionChannelParticipantSchema,
  type FlexV1InteractionInteractionChannelInteractionChannelParticipant,
} from "./flex-v1-interaction-interaction-channel-interaction-channel-participant.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInteractionChannelParticipantResponse = {
  participants?: FlexV1InteractionInteractionChannelInteractionChannelParticipant[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInteractionChannelParticipantResponseProperties: s.Shape<ListInteractionChannelParticipantResponse> =
  {
    participants: s.optional(
      s.array(s.lazy(() => flexV1InteractionInteractionChannelInteractionChannelParticipantInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listInteractionChannelParticipantResponseInternalSchema: Schema<ListInteractionChannelParticipantResponse> =
  s.object<ListInteractionChannelParticipantResponse>(listInteractionChannelParticipantResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInteractionChannelParticipantResponseSchema: Schema<ListInteractionChannelParticipantResponse> =
  s.lazySchema(() =>
    s.object<ListInteractionChannelParticipantResponse>(
      {
        ...listInteractionChannelParticipantResponseProperties,
        participants: s.optional(
          s.array(s.lazy(() => flexV1InteractionInteractionChannelInteractionChannelParticipantSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InteractionInteractionChannelInteractionChannelInviteInternalSchema,
  flexV1InteractionInteractionChannelInteractionChannelInviteSchema,
  type FlexV1InteractionInteractionChannelInteractionChannelInvite,
} from "./flex-v1-interaction-interaction-channel-interaction-channel-invite.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInteractionChannelInviteResponse = {
  invites?: FlexV1InteractionInteractionChannelInteractionChannelInvite[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInteractionChannelInviteResponseProperties: s.Shape<ListInteractionChannelInviteResponse> = {
  invites: s.optional(
    s.array(s.lazy(() => flexV1InteractionInteractionChannelInteractionChannelInviteInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInteractionChannelInviteResponseInternalSchema: Schema<ListInteractionChannelInviteResponse> =
  s.object<ListInteractionChannelInviteResponse>(listInteractionChannelInviteResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInteractionChannelInviteResponseSchema: Schema<ListInteractionChannelInviteResponse> =
  s.lazySchema(() =>
    s.object<ListInteractionChannelInviteResponse>(
      {
        ...listInteractionChannelInviteResponseProperties,
        invites: s.optional(
          s.array(s.lazy(() => flexV1InteractionInteractionChannelInteractionChannelInviteSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interactionChannelParticipantEnumTypeSchema,
  type InteractionChannelParticipantEnumType,
} from "./interaction-channel-participant-enum-type.js";

export type FlexV1InteractionInteractionChannelInteractionChannelParticipant = {
  /**
   * The unique string created by Twilio to identify an Interaction Channel Participant resource.
   */
  sid?: string | null;
  /** Participant type. Can be: `agent`, `customer`, `supervisor`, `external`, `unknown` */
  type?: InteractionChannelParticipantEnumType;
  /** The Interaction Sid for this channel. */
  interactionSid?: string | null;
  /** The Channel Sid for this Participant. */
  channelSid?: string | null;
  url?: string | null;
  /** The Participant's routing properties. */
  routingProperties?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InteractionInteractionChannelInteractionChannelParticipantProperties: s.Shape<FlexV1InteractionInteractionChannelInteractionChannelParticipant> =
  {
    sid: s.optionalNullable(s.string()),
    type: s.optional(s.lazy(() => interactionChannelParticipantEnumTypeSchema)),
    interactionSid: s.optionalNullable(s.string()),
    channelSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    routingProperties: s.optional(s.unknown()),
    _keysMap: {
      interactionSid: "interaction_sid",
      channelSid: "channel_sid",
      routingProperties: "routing_properties",
    },
  };

export const flexV1InteractionInteractionChannelInteractionChannelParticipantInternalSchema: Schema<FlexV1InteractionInteractionChannelInteractionChannelParticipant> =
  s.object<FlexV1InteractionInteractionChannelInteractionChannelParticipant>(
    flexV1InteractionInteractionChannelInteractionChannelParticipantProperties,
    { additionalProperties: s.json() },
  );

export const flexV1InteractionInteractionChannelInteractionChannelParticipantSchema: Schema<FlexV1InteractionInteractionChannelInteractionChannelParticipant> =
  s.lazySchema(() =>
    s.object<FlexV1InteractionInteractionChannelInteractionChannelParticipant>(
      {
        ...flexV1InteractionInteractionChannelInteractionChannelParticipantProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^UT[0-9a-fA-F]{32}$")),
        ),
        interactionSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^KD[0-9a-fA-F]{32}$")),
        ),
        channelSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^UO[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

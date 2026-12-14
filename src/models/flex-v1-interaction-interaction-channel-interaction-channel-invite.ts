import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InteractionInteractionChannelInteractionChannelInvite = {
  /** The unique string created by Twilio to identify an Interaction Channel Invite resource. */
  sid?: string | null;
  /** The Interaction SID for this Channel. */
  interactionSid?: string | null;
  /** The Channel SID for this Invite. */
  channelSid?: string | null;
  /**
   * A JSON object representing the routing rules for the Interaction Channel. See [Outbound SMS
   * Example](https://www.twilio.com/docs/flex/developer/conversations/interactions-api/interactions#agent-initiated-outbound-interactions)
   * for an example Routing object. The Interactions resource uses TaskRouter for all routing
   * functionality. All attributes in the Routing object on your Interaction request body are added
   * “as is” to the task. For a list of known attributes consumed by the Flex UI and/or Flex
   * Insights, see [Known Task
   * Attributes](https://www.twilio.com/docs/flex/developer/conversations/interactions-api#task-attributes).
   */
  routing?: unknown;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InteractionInteractionChannelInteractionChannelInviteProperties: s.Shape<FlexV1InteractionInteractionChannelInteractionChannelInvite> =
  {
    sid: s.optionalNullable(s.string()),
    interactionSid: s.optionalNullable(s.string()),
    channelSid: s.optionalNullable(s.string()),
    routing: s.optional(s.unknown()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      interactionSid: "interaction_sid",
      channelSid: "channel_sid",
    },
  };

export const flexV1InteractionInteractionChannelInteractionChannelInviteInternalSchema: Schema<FlexV1InteractionInteractionChannelInteractionChannelInvite> =
  s.object<FlexV1InteractionInteractionChannelInteractionChannelInvite>(
    flexV1InteractionInteractionChannelInteractionChannelInviteProperties,
    { additionalProperties: s.json() },
  );

export const flexV1InteractionInteractionChannelInteractionChannelInviteSchema: Schema<FlexV1InteractionInteractionChannelInteractionChannelInvite> =
  s.lazySchema(() =>
    s.object<FlexV1InteractionInteractionChannelInteractionChannelInvite>(
      {
        ...flexV1InteractionInteractionChannelInteractionChannelInviteProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^KG[0-9a-fA-F]{32}$")),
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

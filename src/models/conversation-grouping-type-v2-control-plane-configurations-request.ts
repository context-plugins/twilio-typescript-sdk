import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The strategy Conversation Orchestrator uses to assign communications to conversations. */
export const ConversationGroupingTypeV2ControlPlaneConfigurationsRequest = {
  GroupByProfile: "GROUP_BY_PROFILE",
  GroupByParticipantAddresses: "GROUP_BY_PARTICIPANT_ADDRESSES",
  GroupByParticipantAddressesAndChannelType: "GROUP_BY_PARTICIPANT_ADDRESSES_AND_CHANNEL_TYPE",
} as const;
export type ConversationGroupingTypeV2ControlPlaneConfigurationsRequest =
  | (typeof ConversationGroupingTypeV2ControlPlaneConfigurationsRequest)[keyof typeof ConversationGroupingTypeV2ControlPlaneConfigurationsRequest]
  | (string & {});

export const conversationGroupingTypeV2ControlPlaneConfigurationsRequestSchema: EnumSchema<ConversationGroupingTypeV2ControlPlaneConfigurationsRequest> =
  s.enumOf<ConversationGroupingTypeV2ControlPlaneConfigurationsRequest>(
    ConversationGroupingTypeV2ControlPlaneConfigurationsRequest,
  );

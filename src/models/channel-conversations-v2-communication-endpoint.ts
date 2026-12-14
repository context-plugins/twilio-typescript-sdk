import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Channel type. Required when participantId has multiple addresses or when using explicit address.
 */
export const ChannelConversationsV2CommunicationEndpoint = {
  Sms: "SMS",
  Rcs: "RCS",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
} as const;
export type ChannelConversationsV2CommunicationEndpoint =
  | (typeof ChannelConversationsV2CommunicationEndpoint)[keyof typeof ChannelConversationsV2CommunicationEndpoint]
  | (string & {});

export const channelConversationsV2CommunicationEndpointSchema: EnumSchema<ChannelConversationsV2CommunicationEndpoint> =
  s.enumOf<ChannelConversationsV2CommunicationEndpoint>(ChannelConversationsV2CommunicationEndpoint);

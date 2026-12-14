import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channel for Communication. */
export const ChannelConversationOrchestrator = {
  Voice: "VOICE",
  Sms: "SMS",
  Rcs: "RCS",
  Whatsapp: "WHATSAPP",
  Chat: "CHAT",
} as const;
export type ChannelConversationOrchestrator =
  | (typeof ChannelConversationOrchestrator)[keyof typeof ChannelConversationOrchestrator]
  | (string & {});

export const channelConversationOrchestratorSchema: EnumSchema<ChannelConversationOrchestrator> =
  s.enumOf<ChannelConversationOrchestrator>(ChannelConversationOrchestrator);

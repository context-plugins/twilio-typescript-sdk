import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelAddressSchema, type ChannelAddress } from "./channel-address.js";

export type AddressConversationOrchestrator = {
  channel: ChannelAddress;
  address: string;
  channelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressConversationOrchestratorSchema: Schema<AddressConversationOrchestrator> =
  s.object<AddressConversationOrchestrator>(
    {
      channel: channelAddressSchema,
      address: s.string(),
      channelId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

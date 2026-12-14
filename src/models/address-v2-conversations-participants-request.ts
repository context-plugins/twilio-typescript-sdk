import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelVariantYwwvstSchema, type ChannelVariantYwwvst } from "./channel-variant-ywwvst.js";

export type AddressV2ConversationsParticipantsRequest = {
  channel: ChannelVariantYwwvst;
  address: string;
  channelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressV2ConversationsParticipantsRequestSchema: Schema<AddressV2ConversationsParticipantsRequest> =
  s.object<AddressV2ConversationsParticipantsRequest>(
    {
      channel: channelVariantYwwvstSchema,
      address: s.string(),
      channelId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

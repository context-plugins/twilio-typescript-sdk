import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelVariantYwwvstSchema, type ChannelVariantYwwvst } from "./channel-variant-ywwvst.js";

export type RecipientV2ConversationsCommunicationsRequest = {
  address: string;
  channel: ChannelVariantYwwvst;
  participantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipientV2ConversationsCommunicationsRequestSchema: Schema<RecipientV2ConversationsCommunicationsRequest> =
  s.object<RecipientV2ConversationsCommunicationsRequest>(
    {
      address: s.string(),
      channel: channelVariantYwwvstSchema,
      participantId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

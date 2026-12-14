import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flexV1ChannelInternalSchema, flexV1ChannelSchema, type FlexV1Channel } from "./flex-v1-channel.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListChannelResponse = {
  flexChatChannels?: FlexV1Channel[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listChannelResponseProperties: s.Shape<ListChannelResponse> = {
  flexChatChannels: s.optional(s.array(s.lazy(() => flexV1ChannelInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    flexChatChannels: "flex_chat_channels",
  },
};

export const listChannelResponseInternalSchema: Schema<ListChannelResponse> = s.object<ListChannelResponse>(
  listChannelResponseProperties,
  { additionalProperties: s.json() },
);

export const listChannelResponseSchema: Schema<ListChannelResponse> = s.lazySchema(() =>
  s.object<ListChannelResponse>(
    {
      ...listChannelResponseProperties,
      flexChatChannels: s.optional(s.array(s.lazy(() => flexV1ChannelSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

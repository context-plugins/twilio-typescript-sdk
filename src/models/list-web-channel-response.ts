import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1WebChannelInternalSchema,
  flexV1WebChannelSchema,
  type FlexV1WebChannel,
} from "./flex-v1-web-channel.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListWebChannelResponse = {
  flexChatChannels?: FlexV1WebChannel[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWebChannelResponseProperties: s.Shape<ListWebChannelResponse> = {
  flexChatChannels: s.optional(s.array(s.lazy(() => flexV1WebChannelInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    flexChatChannels: "flex_chat_channels",
  },
};

export const listWebChannelResponseInternalSchema: Schema<ListWebChannelResponse> =
  s.object<ListWebChannelResponse>(listWebChannelResponseProperties, { additionalProperties: s.json() });

export const listWebChannelResponseSchema: Schema<ListWebChannelResponse> = s.lazySchema(() =>
  s.object<ListWebChannelResponse>(
    {
      ...listWebChannelResponseProperties,
      flexChatChannels: s.optional(s.array(s.lazy(() => flexV1WebChannelSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

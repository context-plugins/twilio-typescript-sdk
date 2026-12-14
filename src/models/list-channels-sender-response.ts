import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV2ChannelsSenderResponseInternalSchema,
  messagingV2ChannelsSenderResponseSchema,
  type MessagingV2ChannelsSenderResponse,
} from "./messaging-v2-channels-sender-response.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListChannelsSenderResponse = {
  senders?: MessagingV2ChannelsSenderResponse[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listChannelsSenderResponseProperties: s.Shape<ListChannelsSenderResponse> = {
  senders: s.optional(s.array(s.lazy(() => messagingV2ChannelsSenderResponseInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listChannelsSenderResponseInternalSchema: Schema<ListChannelsSenderResponse> =
  s.object<ListChannelsSenderResponse>(listChannelsSenderResponseProperties, {
    additionalProperties: s.json(),
  });

export const listChannelsSenderResponseSchema: Schema<ListChannelsSenderResponse> = s.lazySchema(() =>
  s.object<ListChannelsSenderResponse>(
    {
      ...listChannelsSenderResponseProperties,
      senders: s.optional(s.array(s.lazy(() => messagingV2ChannelsSenderResponseSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

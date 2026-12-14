import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1ServiceChannelSenderInternalSchema,
  messagingV1ServiceChannelSenderSchema,
  type MessagingV1ServiceChannelSender,
} from "./messaging-v1-service-channel-sender.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListChannelSenderResponse = {
  senders?: MessagingV1ServiceChannelSender[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listChannelSenderResponseProperties: s.Shape<ListChannelSenderResponse> = {
  senders: s.optional(s.array(s.lazy(() => messagingV1ServiceChannelSenderInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listChannelSenderResponseInternalSchema: Schema<ListChannelSenderResponse> =
  s.object<ListChannelSenderResponse>(listChannelSenderResponseProperties, {
    additionalProperties: s.json(),
  });

export const listChannelSenderResponseSchema: Schema<ListChannelSenderResponse> = s.lazySchema(() =>
  s.object<ListChannelSenderResponse>(
    {
      ...listChannelSenderResponseProperties,
      senders: s.optional(s.array(s.lazy(() => messagingV1ServiceChannelSenderSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

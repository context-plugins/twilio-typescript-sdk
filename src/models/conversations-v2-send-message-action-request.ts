import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2SendMessagePayloadInternalSchema,
  conversationsV2SendMessagePayloadSchema,
  type ConversationsV2SendMessagePayload,
} from "./conversations-v2-send-message-payload.js";

export type ConversationsV2SendMessageActionRequest = {
  /** Action type discriminator. Accepted values: SEND_MESSAGE. */
  type: string;
  payload: ConversationsV2SendMessagePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2SendMessageActionRequestProperties: s.Shape<ConversationsV2SendMessageActionRequest> = {
  type: s.string(),
  payload: conversationsV2SendMessagePayloadInternalSchema,
};

export const conversationsV2SendMessageActionRequestInternalSchema: Schema<ConversationsV2SendMessageActionRequest> =
  s.object<ConversationsV2SendMessageActionRequest>(conversationsV2SendMessageActionRequestProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2SendMessageActionRequestSchema: Schema<ConversationsV2SendMessageActionRequest> =
  s.lazySchema(() =>
    s.object<ConversationsV2SendMessageActionRequest>(
      {
        ...conversationsV2SendMessageActionRequestProperties,
        payload: conversationsV2SendMessagePayloadSchema,
      },
      { additionalProperties: s.json() },
    ),
  );

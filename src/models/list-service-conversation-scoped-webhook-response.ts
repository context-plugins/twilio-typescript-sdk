import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceConversationServiceConversationScopedWebhookInternalSchema,
  conversationsV1ServiceServiceConversationServiceConversationScopedWebhookSchema,
  type ConversationsV1ServiceServiceConversationServiceConversationScopedWebhook,
} from "./conversations-v1-service-service-conversation-service-conversation-scoped-webhook.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceConversationScopedWebhookResponse = {
  webhooks?: ConversationsV1ServiceServiceConversationServiceConversationScopedWebhook[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceConversationScopedWebhookResponseProperties: s.Shape<ListServiceConversationScopedWebhookResponse> =
  {
    webhooks: s.optional(
      s.array(
        s.lazy(() => conversationsV1ServiceServiceConversationServiceConversationScopedWebhookInternalSchema),
      ),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listServiceConversationScopedWebhookResponseInternalSchema: Schema<ListServiceConversationScopedWebhookResponse> =
  s.object<ListServiceConversationScopedWebhookResponse>(
    listServiceConversationScopedWebhookResponseProperties,
    { additionalProperties: s.json() },
  );

export const listServiceConversationScopedWebhookResponseSchema: Schema<ListServiceConversationScopedWebhookResponse> =
  s.lazySchema(() =>
    s.object<ListServiceConversationScopedWebhookResponse>(
      {
        ...listServiceConversationScopedWebhookResponseProperties,
        webhooks: s.optional(
          s.array(
            s.lazy(() => conversationsV1ServiceServiceConversationServiceConversationScopedWebhookSchema),
          ),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

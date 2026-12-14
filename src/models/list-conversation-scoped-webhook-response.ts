import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ConversationConversationScopedWebhookInternalSchema,
  conversationsV1ConversationConversationScopedWebhookSchema,
  type ConversationsV1ConversationConversationScopedWebhook,
} from "./conversations-v1-conversation-conversation-scoped-webhook.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConversationScopedWebhookResponse = {
  webhooks?: ConversationsV1ConversationConversationScopedWebhook[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConversationScopedWebhookResponseProperties: s.Shape<ListConversationScopedWebhookResponse> = {
  webhooks: s.optional(
    s.array(s.lazy(() => conversationsV1ConversationConversationScopedWebhookInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConversationScopedWebhookResponseInternalSchema: Schema<ListConversationScopedWebhookResponse> =
  s.object<ListConversationScopedWebhookResponse>(listConversationScopedWebhookResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConversationScopedWebhookResponseSchema: Schema<ListConversationScopedWebhookResponse> =
  s.lazySchema(() =>
    s.object<ListConversationScopedWebhookResponse>(
      {
        ...listConversationScopedWebhookResponseProperties,
        webhooks: s.optional(
          s.array(s.lazy(() => conversationsV1ConversationConversationScopedWebhookSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

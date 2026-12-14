import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  MethodConversationOrchestrator,
  methodConversationOrchestratorSchema,
} from "./method-conversation-orchestrator.js";

/** Default webhook configuration for Conversation-level events under this Configuration. */
export type ConversationsV2StatusCallbackConfig = {
  /** Destination URL for webhooks. */
  url: string;
  /** HTTP method used to invoke the webhook URL. @default MethodConversationOrchestrator.Post */
  method?: MethodConversationOrchestrator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2StatusCallbackConfigProperties: s.Shape<ConversationsV2StatusCallbackConfig> = {
  url: s.string(),
  method: s.defaulted(methodConversationOrchestratorSchema, MethodConversationOrchestrator.Post),
};

export const conversationsV2StatusCallbackConfigInternalSchema: Schema<ConversationsV2StatusCallbackConfig> =
  s.object<ConversationsV2StatusCallbackConfig>(conversationsV2StatusCallbackConfigProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2StatusCallbackConfigSchema: Schema<ConversationsV2StatusCallbackConfig> =
  s.lazySchema(() =>
    s.object<ConversationsV2StatusCallbackConfig>(
      {
        ...conversationsV2StatusCallbackConfigProperties,
        url: s.string().check(s.url()),
      },
      { additionalProperties: s.json() },
    ),
  );

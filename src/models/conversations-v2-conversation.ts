import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationInternalSchema, configurationSchema, type Configuration } from "./configuration.js";
import {
  conversationsV2ParticipantSchema,
  type ConversationsV2Participant,
} from "./conversations-v2-participant.js";
import {
  statusConversationOrchestratorSchema,
  type StatusConversationOrchestrator,
} from "./status-conversation-orchestrator.js";

export type ConversationsV2Conversation = {
  /** Conversation ID. */
  id: string;
  /** Account ID. */
  accountId: string;
  /** Configuration ID. */
  configurationId: string;
  /** Conversation status. */
  status?: StatusConversationOrchestrator;
  /** Conversation name. */
  name?: string | null;
  /** Timestamp when this Conversation was created. */
  createdAt?: Date;
  /** Timestamp when this Conversation was last updated. */
  updatedAt?: Date;
  /** Full configuration settings for this Conversation. */
  configuration?: Configuration;
  /** Participants in this Conversation. */
  participants?: ConversationsV2Participant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2ConversationProperties: s.Shape<ConversationsV2Conversation> = {
  id: s.string(),
  accountId: s.string(),
  configurationId: s.string(),
  status: s.optional(s.lazy(() => statusConversationOrchestratorSchema)),
  name: s.optionalNullable(s.string()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
  configuration: s.optional(s.lazy(() => configurationInternalSchema)),
  participants: s.optional(s.array(s.lazy(() => conversationsV2ParticipantSchema))),
};

export const conversationsV2ConversationInternalSchema: Schema<ConversationsV2Conversation> =
  s.object<ConversationsV2Conversation>(conversationsV2ConversationProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2ConversationSchema: Schema<ConversationsV2Conversation> = s.lazySchema(() =>
  s.object<ConversationsV2Conversation>(
    {
      ...conversationsV2ConversationProperties,
      configuration: s.optional(s.lazy(() => configurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

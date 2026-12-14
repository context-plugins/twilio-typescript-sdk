import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationV2ConversationsRequestInternalSchema,
  configurationV2ConversationsRequestSchema,
  type ConfigurationV2ConversationsRequest,
} from "./configuration-v2-conversations-request.js";
import { participantSchema, type Participant } from "./participant.js";

export type V2ConversationsRequest = {
  /** The ID of an existing configuration. */
  configurationId: string;
  /** The name of the conversation. */
  name?: string;
  /** Conversation configuration settings. */
  configuration?: ConfigurationV2ConversationsRequest;
  /** Optional list of Participants to create with the Conversation. */
  participants?: Participant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ConversationsRequestProperties: s.Shape<V2ConversationsRequest> = {
  configurationId: s.string(),
  name: s.optional(s.string()),
  configuration: s.optional(s.lazy(() => configurationV2ConversationsRequestInternalSchema)),
  participants: s.optional(s.array(s.lazy(() => participantSchema))),
};

export const v2ConversationsRequestInternalSchema: Schema<V2ConversationsRequest> =
  s.object<V2ConversationsRequest>(v2ConversationsRequestProperties, { additionalProperties: s.json() });

export const v2ConversationsRequestSchema: Schema<V2ConversationsRequest> = s.lazySchema(() =>
  s.object<V2ConversationsRequest>(
    {
      ...v2ConversationsRequestProperties,
      configuration: s.optional(s.lazy(() => configurationV2ConversationsRequestSchema)),
      participants: s.optional(s.array(s.lazy(() => participantSchema)).check(s.maxLength(50))),
    },
    { additionalProperties: s.json() },
  ),
);

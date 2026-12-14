import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2ConfigurationInternalSchema,
  conversationsV2ConfigurationSchema,
  type ConversationsV2Configuration,
} from "./conversations-v2-configuration.js";
import {
  metaConversationOrchestratorSchema,
  type MetaConversationOrchestrator,
} from "./meta-conversation-orchestrator.js";

export type V2ControlPlaneConfigurationsResponse = {
  configurations: ConversationsV2Configuration[];
  meta: MetaConversationOrchestrator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ControlPlaneConfigurationsResponseProperties: s.Shape<V2ControlPlaneConfigurationsResponse> = {
  configurations: s.array(s.lazy(() => conversationsV2ConfigurationInternalSchema)),
  meta: metaConversationOrchestratorSchema,
};

export const v2ControlPlaneConfigurationsResponseInternalSchema: Schema<V2ControlPlaneConfigurationsResponse> =
  s.object<V2ControlPlaneConfigurationsResponse>(v2ControlPlaneConfigurationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const v2ControlPlaneConfigurationsResponseSchema: Schema<V2ControlPlaneConfigurationsResponse> =
  s.lazySchema(() =>
    s.object<V2ControlPlaneConfigurationsResponse>(
      {
        ...v2ControlPlaneConfigurationsResponseProperties,
        configurations: s.array(s.lazy(() => conversationsV2ConfigurationSchema)).check(s.minLength(0)),
      },
      { additionalProperties: s.json() },
    ),
  );

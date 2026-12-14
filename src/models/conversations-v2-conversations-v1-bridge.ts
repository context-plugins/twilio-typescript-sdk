import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Configuration for Conversations V1 bridge. When set, messaging channels route through
 * Conversations V1. Use this to integrate with existing Conversations V1 applications.
 */
export type ConversationsV2ConversationsV1Bridge = {
  /** The Conversations V1 Service SID (IS prefix). One configuration per V1 Service SID. */
  serviceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2ConversationsV1BridgeProperties: s.Shape<ConversationsV2ConversationsV1Bridge> = {
  serviceId: s.string(),
};

export const conversationsV2ConversationsV1BridgeInternalSchema: Schema<ConversationsV2ConversationsV1Bridge> =
  s.object<ConversationsV2ConversationsV1Bridge>(conversationsV2ConversationsV1BridgeProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2ConversationsV1BridgeSchema: Schema<ConversationsV2ConversationsV1Bridge> =
  s.lazySchema(() =>
    s.object<ConversationsV2ConversationsV1Bridge>(
      {
        ...conversationsV2ConversationsV1BridgeProperties,
        serviceId: s.string().check(s.pattern("^IS[0-9a-f]{32}$")),
      },
      { additionalProperties: s.json() },
    ),
  );

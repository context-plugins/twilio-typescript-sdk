import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2CommunicationInternalSchema,
  conversationsV2CommunicationSchema,
  type ConversationsV2Communication,
} from "./conversations-v2-communication.js";
import { metaWithOptionalKeySchema, type MetaWithOptionalKey } from "./meta-with-optional-key.js";

export type V2ConversationsCommunicationsResponse = {
  communications: ConversationsV2Communication[];
  meta: MetaWithOptionalKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ConversationsCommunicationsResponseProperties: s.Shape<V2ConversationsCommunicationsResponse> = {
  communications: s.array(s.lazy(() => conversationsV2CommunicationInternalSchema)),
  meta: metaWithOptionalKeySchema,
};

export const v2ConversationsCommunicationsResponseInternalSchema: Schema<V2ConversationsCommunicationsResponse> =
  s.object<V2ConversationsCommunicationsResponse>(v2ConversationsCommunicationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const v2ConversationsCommunicationsResponseSchema: Schema<V2ConversationsCommunicationsResponse> =
  s.lazySchema(() =>
    s.object<V2ConversationsCommunicationsResponse>(
      {
        ...v2ConversationsCommunicationsResponseProperties,
        communications: s.array(s.lazy(() => conversationsV2CommunicationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

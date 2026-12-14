import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceInternalSchema,
  conversationsV1ServiceSchema,
  type ConversationsV1Service,
} from "./conversations-v1-service.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceResponseTwilioConversations = {
  services?: ConversationsV1Service[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceResponseTwilioConversationsProperties: s.Shape<ListServiceResponseTwilioConversations> = {
  services: s.optional(s.array(s.lazy(() => conversationsV1ServiceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceResponseTwilioConversationsInternalSchema: Schema<ListServiceResponseTwilioConversations> =
  s.object<ListServiceResponseTwilioConversations>(listServiceResponseTwilioConversationsProperties, {
    additionalProperties: s.json(),
  });

export const listServiceResponseTwilioConversationsSchema: Schema<ListServiceResponseTwilioConversations> =
  s.lazySchema(() =>
    s.object<ListServiceResponseTwilioConversations>(
      {
        ...listServiceResponseTwilioConversationsProperties,
        services: s.optional(s.array(s.lazy(() => conversationsV1ServiceSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

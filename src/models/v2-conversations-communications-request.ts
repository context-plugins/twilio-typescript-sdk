import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorSchema, type Author } from "./author.js";
import {
  recipientV2ConversationsCommunicationsRequestSchema,
  type RecipientV2ConversationsCommunicationsRequest,
} from "./recipient-v2-conversations-communications-request.js";
import {
  contentV2ConversationsCommunicationsRequestSchema,
  type ContentV2ConversationsCommunicationsRequest,
} from "./unions/content-v2-conversations-communications-request.js";

export type V2ConversationsCommunicationsRequest = {
  author: Author;
  /** The content of the Communication. */
  content: ContentV2ConversationsCommunicationsRequest;
  channelId?: string;
  recipients: RecipientV2ConversationsCommunicationsRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ConversationsCommunicationsRequestProperties: s.Shape<V2ConversationsCommunicationsRequest> = {
  author: authorSchema,
  content: contentV2ConversationsCommunicationsRequestSchema,
  channelId: s.optional(s.string()),
  recipients: s.array(s.lazy(() => recipientV2ConversationsCommunicationsRequestSchema)),
};

export const v2ConversationsCommunicationsRequestInternalSchema: Schema<V2ConversationsCommunicationsRequest> =
  s.object<V2ConversationsCommunicationsRequest>(v2ConversationsCommunicationsRequestProperties, {
    additionalProperties: s.json(),
  });

export const v2ConversationsCommunicationsRequestSchema: Schema<V2ConversationsCommunicationsRequest> =
  s.lazySchema(() =>
    s.object<V2ConversationsCommunicationsRequest>(
      {
        ...v2ConversationsCommunicationsRequestProperties,
        recipients: s
          .array(s.lazy(() => recipientV2ConversationsCommunicationsRequestSchema))
          .check(s.minLength(1)),
      },
      { additionalProperties: s.json() },
    ),
  );

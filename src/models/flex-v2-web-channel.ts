import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV2WebChannel = {
  /**
   * The unique string representing the [Conversation
   * resource](https://www.twilio.com/docs/conversations/api/conversation-resource) created.
   */
  conversationSid?: string | null;
  /**
   * The unique string representing the User created and should be authorized to participate in the
   * Conversation. For more details, see [User Identity & Access
   * Tokens](https://www.twilio.com/docs/conversations/identity).
   */
  identity?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV2WebChannelProperties: s.Shape<FlexV2WebChannel> = {
  conversationSid: s.optionalNullable(s.string()),
  identity: s.optionalNullable(s.string()),
  _keysMap: {
    conversationSid: "conversation_sid",
  },
};

export const flexV2WebChannelInternalSchema: Schema<FlexV2WebChannel> = s.object<FlexV2WebChannel>(
  flexV2WebChannelProperties,
  { additionalProperties: s.json() },
);

export const flexV2WebChannelSchema: Schema<FlexV2WebChannel> = s.lazySchema(() =>
  s.object<FlexV2WebChannel>(
    {
      ...flexV2WebChannelProperties,
      conversationSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CH[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

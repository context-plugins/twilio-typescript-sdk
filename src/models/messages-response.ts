import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messagePropertiesSchema, type MessageProperties } from "./message-properties.js";

export type MessagesResponse = {
  /** The SID of the account that owns this opt-out configuration */
  accountSid: string;
  /** The SID of the opt-out configuration */
  optOutSid: string;
  /** List of message configurations for different keyword types */
  config: MessageProperties[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagesResponseProperties: s.Shape<MessagesResponse> = {
  accountSid: s.string(),
  optOutSid: s.string(),
  config: s.array(s.lazy(() => messagePropertiesSchema)),
  _keysMap: {
    accountSid: "account_sid",
    optOutSid: "opt_out_sid",
  },
};

export const messagesResponseInternalSchema: Schema<MessagesResponse> = s.object<MessagesResponse>(
  messagesResponseProperties,
  { additionalProperties: s.json() },
);

export const messagesResponseSchema: Schema<MessagesResponse> = s.lazySchema(() =>
  s.object<MessagesResponse>(
    {
      ...messagesResponseProperties,
      accountSid: s.string().check(s.pattern("^AC[0-9a-fA-F]{32}$")),
      optOutSid: s.string().check(s.pattern("^OO[0-9a-fA-F]{32}$")),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeConfigSchema, type MessageTypeConfig } from "./message-type-config.js";

export type MessageTypesResponse = {
  /** The SID of the account that owns this opt-out configuration */
  accountSid: string;
  /** The SID of the opt-out configuration */
  optOutSid: string;
  /** List of message types associated with this opt-out configuration */
  messageTypes: MessageTypeConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messageTypesResponseProperties: s.Shape<MessageTypesResponse> = {
  accountSid: s.string(),
  optOutSid: s.string(),
  messageTypes: s.array(s.lazy(() => messageTypeConfigSchema)),
  _keysMap: {
    accountSid: "account_sid",
    optOutSid: "opt_out_sid",
    messageTypes: "message_types",
  },
};

export const messageTypesResponseInternalSchema: Schema<MessageTypesResponse> =
  s.object<MessageTypesResponse>(messageTypesResponseProperties, { additionalProperties: s.json() });

export const messageTypesResponseSchema: Schema<MessageTypesResponse> = s.lazySchema(() =>
  s.object<MessageTypesResponse>(
    {
      ...messageTypesResponseProperties,
      accountSid: s.string().check(s.pattern("^AC[0-9a-fA-F]{32}$")),
      optOutSid: s.string().check(s.pattern("^OO[0-9a-fA-F]{32}$")),
    },
    { additionalProperties: s.json() },
  ),
);

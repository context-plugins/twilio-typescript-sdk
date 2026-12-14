import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeConfigSchema, type MessageTypeConfig } from "./message-type-config.js";

export type SupportedMessageTypes = {
  /** List of supported message types for opt-out configurations */
  messageTypes: MessageTypeConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportedMessageTypesSchema: Schema<SupportedMessageTypes> = s.object<SupportedMessageTypes>(
  {
    messageTypes: s.array(s.lazy(() => messageTypeConfigSchema)),
    _keysMap: {
      messageTypes: "message_types",
    },
  },
  { additionalProperties: s.json() },
);

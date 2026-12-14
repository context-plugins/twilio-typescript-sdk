import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageTypeConfig = {
  /** The message type key/identifier (typically country codes or special identifiers) */
  key: string;
  /** Human-readable display name for the message type */
  friendlyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageTypeConfigSchema: Schema<MessageTypeConfig> = s.object<MessageTypeConfig>(
  {
    key: s.string(),
    friendlyName: s.string(),
    _keysMap: {
      friendlyName: "friendly_name",
    },
  },
  { additionalProperties: s.json() },
);

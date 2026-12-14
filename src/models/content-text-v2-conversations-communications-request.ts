import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentTextV2ConversationsCommunicationsRequest = {
  /** @default "TEXT" */
  type?: "TEXT";
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentTextV2ConversationsCommunicationsRequestSchema: Schema<ContentTextV2ConversationsCommunicationsRequest> =
  s.object<ContentTextV2ConversationsCommunicationsRequest>(
    {
      type: s.defaulted(s.literal("TEXT"), "TEXT"),
      text: s.string(),
    },
    { additionalProperties: s.json() },
  );

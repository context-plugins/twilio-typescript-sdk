import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaConversationOrchestrator = {
  /** The key of the list property contains the actual data items */
  key: string;
  /** The actual number of items returned in this response */
  pageSize: number;
  /** Token to fetch the previous page of results */
  previousToken?: string;
  /** Token to fetch the next page of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaConversationOrchestratorSchema: Schema<MetaConversationOrchestrator> =
  s.object<MetaConversationOrchestrator>(
    {
      key: s.string(),
      pageSize: s.int(),
      previousToken: s.optional(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

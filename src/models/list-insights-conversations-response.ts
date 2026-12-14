import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1InsightsConversationsSchema,
  type FlexV1InsightsConversations,
} from "./flex-v1-insights-conversations.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListInsightsConversationsResponse = {
  conversations?: FlexV1InsightsConversations[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInsightsConversationsResponseProperties: s.Shape<ListInsightsConversationsResponse> = {
  conversations: s.optional(s.array(s.lazy(() => flexV1InsightsConversationsSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listInsightsConversationsResponseInternalSchema: Schema<ListInsightsConversationsResponse> =
  s.object<ListInsightsConversationsResponse>(listInsightsConversationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInsightsConversationsResponseSchema: Schema<ListInsightsConversationsResponse> =
  s.lazySchema(() =>
    s.object<ListInsightsConversationsResponse>(
      {
        ...listInsightsConversationsResponseProperties,
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

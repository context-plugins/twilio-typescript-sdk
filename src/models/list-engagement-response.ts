import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV1FlowEngagementInternalSchema,
  studioV1FlowEngagementSchema,
  type StudioV1FlowEngagement,
} from "./studio-v1-flow-engagement.js";

export type ListEngagementResponse = {
  engagements?: StudioV1FlowEngagement[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEngagementResponseProperties: s.Shape<ListEngagementResponse> = {
  engagements: s.optional(s.array(s.lazy(() => studioV1FlowEngagementInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEngagementResponseInternalSchema: Schema<ListEngagementResponse> =
  s.object<ListEngagementResponse>(listEngagementResponseProperties, { additionalProperties: s.json() });

export const listEngagementResponseSchema: Schema<ListEngagementResponse> = s.lazySchema(() =>
  s.object<ListEngagementResponse>(
    {
      ...listEngagementResponseProperties,
      engagements: s.optional(s.array(s.lazy(() => studioV1FlowEngagementSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

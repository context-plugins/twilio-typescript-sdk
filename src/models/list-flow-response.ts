import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import { studioV1FlowInternalSchema, studioV1FlowSchema, type StudioV1Flow } from "./studio-v1-flow.js";

export type ListFlowResponse = {
  flows?: StudioV1Flow[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listFlowResponseProperties: s.Shape<ListFlowResponse> = {
  flows: s.optional(s.array(s.lazy(() => studioV1FlowInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listFlowResponseInternalSchema: Schema<ListFlowResponse> = s.object<ListFlowResponse>(
  listFlowResponseProperties,
  { additionalProperties: s.json() },
);

export const listFlowResponseSchema: Schema<ListFlowResponse> = s.lazySchema(() =>
  s.object<ListFlowResponse>(
    {
      ...listFlowResponseProperties,
      flows: s.optional(s.array(s.lazy(() => studioV1FlowSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV1FlowEngagementStepInternalSchema,
  studioV1FlowEngagementStepSchema,
  type StudioV1FlowEngagementStep,
} from "./studio-v1-flow-engagement-step.js";

export type ListStepResponse = {
  steps?: StudioV1FlowEngagementStep[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listStepResponseProperties: s.Shape<ListStepResponse> = {
  steps: s.optional(s.array(s.lazy(() => studioV1FlowEngagementStepInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listStepResponseInternalSchema: Schema<ListStepResponse> = s.object<ListStepResponse>(
  listStepResponseProperties,
  { additionalProperties: s.json() },
);

export const listStepResponseSchema: Schema<ListStepResponse> = s.lazySchema(() =>
  s.object<ListStepResponse>(
    {
      ...listStepResponseProperties,
      steps: s.optional(s.array(s.lazy(() => studioV1FlowEngagementStepSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

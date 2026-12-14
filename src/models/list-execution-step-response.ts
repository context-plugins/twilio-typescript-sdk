import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV1FlowExecutionExecutionStepInternalSchema,
  studioV1FlowExecutionExecutionStepSchema,
  type StudioV1FlowExecutionExecutionStep,
} from "./studio-v1-flow-execution-execution-step.js";

export type ListExecutionStepResponse = {
  steps?: StudioV1FlowExecutionExecutionStep[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listExecutionStepResponseProperties: s.Shape<ListExecutionStepResponse> = {
  steps: s.optional(s.array(s.lazy(() => studioV1FlowExecutionExecutionStepInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listExecutionStepResponseInternalSchema: Schema<ListExecutionStepResponse> =
  s.object<ListExecutionStepResponse>(listExecutionStepResponseProperties, {
    additionalProperties: s.json(),
  });

export const listExecutionStepResponseSchema: Schema<ListExecutionStepResponse> = s.lazySchema(() =>
  s.object<ListExecutionStepResponse>(
    {
      ...listExecutionStepResponseProperties,
      steps: s.optional(s.array(s.lazy(() => studioV1FlowExecutionExecutionStepSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

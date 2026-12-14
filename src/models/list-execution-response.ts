import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV1FlowExecutionInternalSchema,
  studioV1FlowExecutionSchema,
  type StudioV1FlowExecution,
} from "./studio-v1-flow-execution.js";

export type ListExecutionResponse = {
  executions?: StudioV1FlowExecution[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listExecutionResponseProperties: s.Shape<ListExecutionResponse> = {
  executions: s.optional(s.array(s.lazy(() => studioV1FlowExecutionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listExecutionResponseInternalSchema: Schema<ListExecutionResponse> =
  s.object<ListExecutionResponse>(listExecutionResponseProperties, { additionalProperties: s.json() });

export const listExecutionResponseSchema: Schema<ListExecutionResponse> = s.lazySchema(() =>
  s.object<ListExecutionResponse>(
    {
      ...listExecutionResponseProperties,
      executions: s.optional(s.array(s.lazy(() => studioV1FlowExecutionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

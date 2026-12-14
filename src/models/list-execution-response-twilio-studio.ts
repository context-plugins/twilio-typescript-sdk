import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV2FlowExecutionInternalSchema,
  studioV2FlowExecutionSchema,
  type StudioV2FlowExecution,
} from "./studio-v2-flow-execution.js";

export type ListExecutionResponseTwilioStudio = {
  executions?: StudioV2FlowExecution[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listExecutionResponseTwilioStudioProperties: s.Shape<ListExecutionResponseTwilioStudio> = {
  executions: s.optional(s.array(s.lazy(() => studioV2FlowExecutionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listExecutionResponseTwilioStudioInternalSchema: Schema<ListExecutionResponseTwilioStudio> =
  s.object<ListExecutionResponseTwilioStudio>(listExecutionResponseTwilioStudioProperties, {
    additionalProperties: s.json(),
  });

export const listExecutionResponseTwilioStudioSchema: Schema<ListExecutionResponseTwilioStudio> =
  s.lazySchema(() =>
    s.object<ListExecutionResponseTwilioStudio>(
      {
        ...listExecutionResponseTwilioStudioProperties,
        executions: s.optional(s.array(s.lazy(() => studioV2FlowExecutionSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

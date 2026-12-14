import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV2FlowExecutionExecutionStepInternalSchema,
  studioV2FlowExecutionExecutionStepSchema,
  type StudioV2FlowExecutionExecutionStep,
} from "./studio-v2-flow-execution-execution-step.js";

export type ListExecutionStepResponseTwilioStudio = {
  steps?: StudioV2FlowExecutionExecutionStep[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listExecutionStepResponseTwilioStudioProperties: s.Shape<ListExecutionStepResponseTwilioStudio> = {
  steps: s.optional(s.array(s.lazy(() => studioV2FlowExecutionExecutionStepInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listExecutionStepResponseTwilioStudioInternalSchema: Schema<ListExecutionStepResponseTwilioStudio> =
  s.object<ListExecutionStepResponseTwilioStudio>(listExecutionStepResponseTwilioStudioProperties, {
    additionalProperties: s.json(),
  });

export const listExecutionStepResponseTwilioStudioSchema: Schema<ListExecutionStepResponseTwilioStudio> =
  s.lazySchema(() =>
    s.object<ListExecutionStepResponseTwilioStudio>(
      {
        ...listExecutionStepResponseTwilioStudioProperties,
        steps: s.optional(s.array(s.lazy(() => studioV2FlowExecutionExecutionStepSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

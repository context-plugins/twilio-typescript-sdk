import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import { studioV2FlowInternalSchema, studioV2FlowSchema, type StudioV2Flow } from "./studio-v2-flow.js";

export type ListFlowResponseTwilioStudio = {
  flows?: StudioV2Flow[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listFlowResponseTwilioStudioProperties: s.Shape<ListFlowResponseTwilioStudio> = {
  flows: s.optional(s.array(s.lazy(() => studioV2FlowInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listFlowResponseTwilioStudioInternalSchema: Schema<ListFlowResponseTwilioStudio> =
  s.object<ListFlowResponseTwilioStudio>(listFlowResponseTwilioStudioProperties, {
    additionalProperties: s.json(),
  });

export const listFlowResponseTwilioStudioSchema: Schema<ListFlowResponseTwilioStudio> = s.lazySchema(() =>
  s.object<ListFlowResponseTwilioStudio>(
    {
      ...listFlowResponseTwilioStudioProperties,
      flows: s.optional(s.array(s.lazy(() => studioV2FlowSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

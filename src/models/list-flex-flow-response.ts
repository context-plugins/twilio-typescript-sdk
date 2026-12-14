import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flexV1FlexFlowInternalSchema,
  flexV1FlexFlowSchema,
  type FlexV1FlexFlow,
} from "./flex-v1-flex-flow.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListFlexFlowResponse = {
  flexFlows?: FlexV1FlexFlow[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listFlexFlowResponseProperties: s.Shape<ListFlexFlowResponse> = {
  flexFlows: s.optional(s.array(s.lazy(() => flexV1FlexFlowInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    flexFlows: "flex_flows",
  },
};

export const listFlexFlowResponseInternalSchema: Schema<ListFlexFlowResponse> =
  s.object<ListFlexFlowResponse>(listFlexFlowResponseProperties, { additionalProperties: s.json() });

export const listFlexFlowResponseSchema: Schema<ListFlexFlowResponse> = s.lazySchema(() =>
  s.object<ListFlexFlowResponse>(
    {
      ...listFlexFlowResponseProperties,
      flexFlows: s.optional(s.array(s.lazy(() => flexV1FlexFlowSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

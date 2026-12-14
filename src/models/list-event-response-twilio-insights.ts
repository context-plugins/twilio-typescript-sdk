import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1CallEventInternalSchema,
  insightsV1CallEventSchema,
  type InsightsV1CallEvent,
} from "./insights-v1-call-event.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListEventResponseTwilioInsights = {
  events?: InsightsV1CallEvent[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEventResponseTwilioInsightsProperties: s.Shape<ListEventResponseTwilioInsights> = {
  events: s.optional(s.array(s.lazy(() => insightsV1CallEventInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEventResponseTwilioInsightsInternalSchema: Schema<ListEventResponseTwilioInsights> =
  s.object<ListEventResponseTwilioInsights>(listEventResponseTwilioInsightsProperties, {
    additionalProperties: s.json(),
  });

export const listEventResponseTwilioInsightsSchema: Schema<ListEventResponseTwilioInsights> = s.lazySchema(
  () =>
    s.object<ListEventResponseTwilioInsights>(
      {
        ...listEventResponseTwilioInsightsProperties,
        events: s.optional(s.array(s.lazy(() => insightsV1CallEventSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

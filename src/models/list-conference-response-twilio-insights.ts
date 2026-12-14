import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1ConferenceInternalSchema,
  insightsV1ConferenceSchema,
  type InsightsV1Conference,
} from "./insights-v1-conference.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConferenceResponseTwilioInsights = {
  conferences?: InsightsV1Conference[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConferenceResponseTwilioInsightsProperties: s.Shape<ListConferenceResponseTwilioInsights> = {
  conferences: s.optional(s.array(s.lazy(() => insightsV1ConferenceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConferenceResponseTwilioInsightsInternalSchema: Schema<ListConferenceResponseTwilioInsights> =
  s.object<ListConferenceResponseTwilioInsights>(listConferenceResponseTwilioInsightsProperties, {
    additionalProperties: s.json(),
  });

export const listConferenceResponseTwilioInsightsSchema: Schema<ListConferenceResponseTwilioInsights> =
  s.lazySchema(() =>
    s.object<ListConferenceResponseTwilioInsights>(
      {
        ...listConferenceResponseTwilioInsightsProperties,
        conferences: s.optional(s.array(s.lazy(() => insightsV1ConferenceSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

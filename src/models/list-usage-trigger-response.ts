import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountUsageUsageTriggerInternalSchema,
  apiV2010AccountUsageUsageTriggerSchema,
  type ApiV2010AccountUsageUsageTrigger,
} from "./api-v2010-account-usage-usage-trigger.js";

export type ListUsageTriggerResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  usageTriggers?: ApiV2010AccountUsageUsageTrigger[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listUsageTriggerResponseProperties: s.Shape<ListUsageTriggerResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  usageTriggers: s.optional(s.array(s.lazy(() => apiV2010AccountUsageUsageTriggerInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    usageTriggers: "usage_triggers",
  },
};

export const listUsageTriggerResponseInternalSchema: Schema<ListUsageTriggerResponse> =
  s.object<ListUsageTriggerResponse>(listUsageTriggerResponseProperties, { additionalProperties: s.json() });

export const listUsageTriggerResponseSchema: Schema<ListUsageTriggerResponse> = s.lazySchema(() =>
  s.object<ListUsageTriggerResponse>(
    {
      ...listUsageTriggerResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      usageTriggers: s.optional(s.array(s.lazy(() => apiV2010AccountUsageUsageTriggerSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

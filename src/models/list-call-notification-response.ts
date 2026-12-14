import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountCallCallNotificationInternalSchema,
  apiV2010AccountCallCallNotificationSchema,
  type ApiV2010AccountCallCallNotification,
} from "./api-v2010-account-call-call-notification.js";

export type ListCallNotificationResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  notifications?: ApiV2010AccountCallCallNotification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCallNotificationResponseProperties: s.Shape<ListCallNotificationResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  notifications: s.optional(s.array(s.lazy(() => apiV2010AccountCallCallNotificationInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listCallNotificationResponseInternalSchema: Schema<ListCallNotificationResponse> =
  s.object<ListCallNotificationResponse>(listCallNotificationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCallNotificationResponseSchema: Schema<ListCallNotificationResponse> = s.lazySchema(() =>
  s.object<ListCallNotificationResponse>(
    {
      ...listCallNotificationResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      notifications: s.optional(s.array(s.lazy(() => apiV2010AccountCallCallNotificationSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

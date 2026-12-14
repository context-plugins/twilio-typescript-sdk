import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountNotificationInternalSchema,
  apiV2010AccountNotificationSchema,
  type ApiV2010AccountNotification,
} from "./api-v2010-account-notification.js";

export type ListNotificationResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  notifications?: ApiV2010AccountNotification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listNotificationResponseProperties: s.Shape<ListNotificationResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  notifications: s.optional(s.array(s.lazy(() => apiV2010AccountNotificationInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listNotificationResponseInternalSchema: Schema<ListNotificationResponse> =
  s.object<ListNotificationResponse>(listNotificationResponseProperties, { additionalProperties: s.json() });

export const listNotificationResponseSchema: Schema<ListNotificationResponse> = s.lazySchema(() =>
  s.object<ListNotificationResponse>(
    {
      ...listNotificationResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      notifications: s.optional(s.array(s.lazy(() => apiV2010AccountNotificationSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

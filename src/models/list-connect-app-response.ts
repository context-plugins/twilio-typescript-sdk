import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountConnectAppInternalSchema,
  apiV2010AccountConnectAppSchema,
  type ApiV2010AccountConnectApp,
} from "./api-v2010-account-connect-app.js";

export type ListConnectAppResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  connectApps?: ApiV2010AccountConnectApp[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConnectAppResponseProperties: s.Shape<ListConnectAppResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  connectApps: s.optional(s.array(s.lazy(() => apiV2010AccountConnectAppInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    connectApps: "connect_apps",
  },
};

export const listConnectAppResponseInternalSchema: Schema<ListConnectAppResponse> =
  s.object<ListConnectAppResponse>(listConnectAppResponseProperties, { additionalProperties: s.json() });

export const listConnectAppResponseSchema: Schema<ListConnectAppResponse> = s.lazySchema(() =>
  s.object<ListConnectAppResponse>(
    {
      ...listConnectAppResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      connectApps: s.optional(s.array(s.lazy(() => apiV2010AccountConnectAppSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

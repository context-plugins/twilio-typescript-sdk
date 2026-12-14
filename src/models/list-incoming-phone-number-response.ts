import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountIncomingPhoneNumberInternalSchema,
  apiV2010AccountIncomingPhoneNumberSchema,
  type ApiV2010AccountIncomingPhoneNumber,
} from "./api-v2010-account-incoming-phone-number.js";

export type ListIncomingPhoneNumberResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  incomingPhoneNumbers?: ApiV2010AccountIncomingPhoneNumber[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listIncomingPhoneNumberResponseProperties: s.Shape<ListIncomingPhoneNumberResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  incomingPhoneNumbers: s.optional(s.array(s.lazy(() => apiV2010AccountIncomingPhoneNumberInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    incomingPhoneNumbers: "incoming_phone_numbers",
  },
};

export const listIncomingPhoneNumberResponseInternalSchema: Schema<ListIncomingPhoneNumberResponse> =
  s.object<ListIncomingPhoneNumberResponse>(listIncomingPhoneNumberResponseProperties, {
    additionalProperties: s.json(),
  });

export const listIncomingPhoneNumberResponseSchema: Schema<ListIncomingPhoneNumberResponse> = s.lazySchema(
  () =>
    s.object<ListIncomingPhoneNumberResponse>(
      {
        ...listIncomingPhoneNumberResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        incomingPhoneNumbers: s.optional(s.array(s.lazy(() => apiV2010AccountIncomingPhoneNumberSchema))),
      },
      { additionalProperties: s.json() },
    ),
);

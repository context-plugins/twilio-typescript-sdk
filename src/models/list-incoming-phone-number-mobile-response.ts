import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberMobileInternalSchema,
  apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberMobileSchema,
  type ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberMobile,
} from "./api-v2010-account-incoming-phone-number-incoming-phone-number-mobile.js";

export type ListIncomingPhoneNumberMobileResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  incomingPhoneNumbers?: ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberMobile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listIncomingPhoneNumberMobileResponseProperties: s.Shape<ListIncomingPhoneNumberMobileResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  incomingPhoneNumbers: s.optional(
    s.array(s.lazy(() => apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberMobileInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    incomingPhoneNumbers: "incoming_phone_numbers",
  },
};

export const listIncomingPhoneNumberMobileResponseInternalSchema: Schema<ListIncomingPhoneNumberMobileResponse> =
  s.object<ListIncomingPhoneNumberMobileResponse>(listIncomingPhoneNumberMobileResponseProperties, {
    additionalProperties: s.json(),
  });

export const listIncomingPhoneNumberMobileResponseSchema: Schema<ListIncomingPhoneNumberMobileResponse> =
  s.lazySchema(() =>
    s.object<ListIncomingPhoneNumberMobileResponse>(
      {
        ...listIncomingPhoneNumberMobileResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        incomingPhoneNumbers: s.optional(
          s.array(s.lazy(() => apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberMobileSchema)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberMobileSchema,
  type ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberMobile,
} from "./api-v2010-account-available-phone-number-country-available-phone-number-mobile.js";

export type ListAvailablePhoneNumberMobileResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  availablePhoneNumbers?: ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberMobile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAvailablePhoneNumberMobileResponseProperties: s.Shape<ListAvailablePhoneNumberMobileResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  availablePhoneNumbers: s.optional(
    s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberMobileSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    availablePhoneNumbers: "available_phone_numbers",
  },
};

export const listAvailablePhoneNumberMobileResponseInternalSchema: Schema<ListAvailablePhoneNumberMobileResponse> =
  s.object<ListAvailablePhoneNumberMobileResponse>(listAvailablePhoneNumberMobileResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAvailablePhoneNumberMobileResponseSchema: Schema<ListAvailablePhoneNumberMobileResponse> =
  s.lazySchema(() =>
    s.object<ListAvailablePhoneNumberMobileResponse>(
      {
        ...listAvailablePhoneNumberMobileResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

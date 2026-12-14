import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberNationalSchema,
  type ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberNational,
} from "./api-v2010-account-available-phone-number-country-available-phone-number-national.js";

export type ListAvailablePhoneNumberNationalResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  availablePhoneNumbers?: ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberNational[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAvailablePhoneNumberNationalResponseProperties: s.Shape<ListAvailablePhoneNumberNationalResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    availablePhoneNumbers: s.optional(
      s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberNationalSchema)),
    ),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
      availablePhoneNumbers: "available_phone_numbers",
    },
  };

export const listAvailablePhoneNumberNationalResponseInternalSchema: Schema<ListAvailablePhoneNumberNationalResponse> =
  s.object<ListAvailablePhoneNumberNationalResponse>(listAvailablePhoneNumberNationalResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAvailablePhoneNumberNationalResponseSchema: Schema<ListAvailablePhoneNumberNationalResponse> =
  s.lazySchema(() =>
    s.object<ListAvailablePhoneNumberNationalResponse>(
      {
        ...listAvailablePhoneNumberNationalResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

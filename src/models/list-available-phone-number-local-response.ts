import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberLocalSchema,
  type ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberLocal,
} from "./api-v2010-account-available-phone-number-country-available-phone-number-local.js";

export type ListAvailablePhoneNumberLocalResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  availablePhoneNumbers?: ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberLocal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAvailablePhoneNumberLocalResponseProperties: s.Shape<ListAvailablePhoneNumberLocalResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  availablePhoneNumbers: s.optional(
    s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberLocalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    availablePhoneNumbers: "available_phone_numbers",
  },
};

export const listAvailablePhoneNumberLocalResponseInternalSchema: Schema<ListAvailablePhoneNumberLocalResponse> =
  s.object<ListAvailablePhoneNumberLocalResponse>(listAvailablePhoneNumberLocalResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAvailablePhoneNumberLocalResponseSchema: Schema<ListAvailablePhoneNumberLocalResponse> =
  s.lazySchema(() =>
    s.object<ListAvailablePhoneNumberLocalResponse>(
      {
        ...listAvailablePhoneNumberLocalResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

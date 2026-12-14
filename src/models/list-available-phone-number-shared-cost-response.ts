import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberSharedCostSchema,
  type ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberSharedCost,
} from "./api-v2010-account-available-phone-number-country-available-phone-number-shared-cost.js";

export type ListAvailablePhoneNumberSharedCostResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  availablePhoneNumbers?: ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberSharedCost[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAvailablePhoneNumberSharedCostResponseProperties: s.Shape<ListAvailablePhoneNumberSharedCostResponse> =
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
      s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberSharedCostSchema)),
    ),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
      availablePhoneNumbers: "available_phone_numbers",
    },
  };

export const listAvailablePhoneNumberSharedCostResponseInternalSchema: Schema<ListAvailablePhoneNumberSharedCostResponse> =
  s.object<ListAvailablePhoneNumberSharedCostResponse>(listAvailablePhoneNumberSharedCostResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAvailablePhoneNumberSharedCostResponseSchema: Schema<ListAvailablePhoneNumberSharedCostResponse> =
  s.lazySchema(() =>
    s.object<ListAvailablePhoneNumberSharedCostResponse>(
      {
        ...listAvailablePhoneNumberSharedCostResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

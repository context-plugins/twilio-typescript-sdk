import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberVoipSchema,
  type ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberVoip,
} from "./api-v2010-account-available-phone-number-country-available-phone-number-voip.js";

export type ListAvailablePhoneNumberVoipResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  availablePhoneNumbers?: ApiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberVoip[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAvailablePhoneNumberVoipResponseProperties: s.Shape<ListAvailablePhoneNumberVoipResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  availablePhoneNumbers: s.optional(
    s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountryAvailablePhoneNumberVoipSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    availablePhoneNumbers: "available_phone_numbers",
  },
};

export const listAvailablePhoneNumberVoipResponseInternalSchema: Schema<ListAvailablePhoneNumberVoipResponse> =
  s.object<ListAvailablePhoneNumberVoipResponse>(listAvailablePhoneNumberVoipResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAvailablePhoneNumberVoipResponseSchema: Schema<ListAvailablePhoneNumberVoipResponse> =
  s.lazySchema(() =>
    s.object<ListAvailablePhoneNumberVoipResponse>(
      {
        ...listAvailablePhoneNumberVoipResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

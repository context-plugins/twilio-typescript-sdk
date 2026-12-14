import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAvailablePhoneNumberCountryInternalSchema,
  apiV2010AccountAvailablePhoneNumberCountrySchema,
  type ApiV2010AccountAvailablePhoneNumberCountry,
} from "./api-v2010-account-available-phone-number-country.js";

export type ListAvailablePhoneNumberCountryResponse = {
  countries?: ApiV2010AccountAvailablePhoneNumberCountry[];
  uri?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAvailablePhoneNumberCountryResponseProperties: s.Shape<ListAvailablePhoneNumberCountryResponse> = {
  countries: s.optional(s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountryInternalSchema))),
  uri: s.optionalNullable(s.string()),
};

export const listAvailablePhoneNumberCountryResponseInternalSchema: Schema<ListAvailablePhoneNumberCountryResponse> =
  s.object<ListAvailablePhoneNumberCountryResponse>(listAvailablePhoneNumberCountryResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAvailablePhoneNumberCountryResponseSchema: Schema<ListAvailablePhoneNumberCountryResponse> =
  s.lazySchema(() =>
    s.object<ListAvailablePhoneNumberCountryResponse>(
      {
        ...listAvailablePhoneNumberCountryResponseProperties,
        countries: s.optional(s.array(s.lazy(() => apiV2010AccountAvailablePhoneNumberCountrySchema))),
        uri: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

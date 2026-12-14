import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LookupsV1PhoneNumber = {
  /** The name of the phone number's owner. If `null`, that information was not available. */
  callerName?: unknown;
  /**
   * The [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) for the phone number.
   */
  countryCode?: string | null;
  /**
   * The phone number in [E.164](https://www.twilio.com/docs/glossary/what-e164) format, which
   * consists of a + followed by the country code and subscriber number.
   */
  phoneNumber?: string | null;
  /** The phone number, in national format. */
  nationalFormat?: string | null;
  /** The telecom company that provides the phone number. */
  carrier?: unknown;
  /**
   * A JSON string with the results of the Add-ons you specified in the `add_ons` parameters. For
   * the format of the object, see [Using Add-ons](https://www.twilio.com/docs/add-ons).
   */
  addOns?: unknown;
  /** The absolute URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const lookupsV1PhoneNumberProperties: s.Shape<LookupsV1PhoneNumber> = {
  callerName: s.optional(s.unknown()),
  countryCode: s.optionalNullable(s.string()),
  phoneNumber: s.optionalNullable(s.string()),
  nationalFormat: s.optionalNullable(s.string()),
  carrier: s.optional(s.unknown()),
  addOns: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    callerName: "caller_name",
    countryCode: "country_code",
    phoneNumber: "phone_number",
    nationalFormat: "national_format",
    addOns: "add_ons",
  },
};

export const lookupsV1PhoneNumberInternalSchema: Schema<LookupsV1PhoneNumber> =
  s.object<LookupsV1PhoneNumber>(lookupsV1PhoneNumberProperties, { additionalProperties: s.json() });

export const lookupsV1PhoneNumberSchema: Schema<LookupsV1PhoneNumber> = s.lazySchema(() =>
  s.object<LookupsV1PhoneNumber>(
    {
      ...lookupsV1PhoneNumberProperties,
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

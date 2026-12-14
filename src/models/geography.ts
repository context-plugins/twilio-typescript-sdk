import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The geographic information associated with the phone number. */
export type Geography = {
  isoCountry?: string;
  region?: string;
  locality?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  lata?: string;
  rateCenter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geographySchema: Schema<Geography> = s.object<Geography>(
  {
    isoCountry: s.optional(s.string()),
    region: s.optional(s.string()),
    locality: s.optional(s.string()),
    postalCode: s.optional(s.string()),
    latitude: s.optional(s.float64()),
    longitude: s.optional(s.float64()),
    lata: s.optional(s.string()),
    rateCenter: s.optional(s.string()),
    _keysMap: {
      isoCountry: "IsoCountry",
      region: "Region",
      locality: "Locality",
      postalCode: "PostalCode",
      latitude: "Latitude",
      longitude: "Longitude",
      lata: "Lata",
      rateCenter: "RateCenter",
    },
  },
  { additionalProperties: s.json() },
);

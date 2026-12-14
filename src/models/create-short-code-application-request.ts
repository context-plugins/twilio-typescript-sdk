import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { businessInformationSchema, type BusinessInformation } from "./business-information.js";
import { setupSchema, type Setup } from "./setup.js";

export type CreateShortCodeApplicationRequest = {
  /** The friendly name for the short code application. */
  friendlyName: string;
  /** The ISO country code. */
  isoCountry: string;
  /** Business information associated with the application. */
  businessInformation: BusinessInformation;
  setup: Setup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createShortCodeApplicationRequestSchema: Schema<CreateShortCodeApplicationRequest> =
  s.object<CreateShortCodeApplicationRequest>(
    {
      friendlyName: s.string(),
      isoCountry: s.string(),
      businessInformation: businessInformationSchema,
      setup: setupSchema,
      _keysMap: {
        friendlyName: "friendly_name",
        isoCountry: "iso_country",
        businessInformation: "business_information",
      },
    },
    { additionalProperties: s.json() },
  );

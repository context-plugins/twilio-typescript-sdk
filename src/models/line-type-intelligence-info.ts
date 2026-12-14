import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineTypeIntelligenceInfo = {
  mobileCountryCode?: string;
  mobileNetworkCode?: string;
  carrierName?: string;
  type?: string;
  errorCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineTypeIntelligenceInfoSchema: Schema<LineTypeIntelligenceInfo> =
  s.object<LineTypeIntelligenceInfo>(
    {
      mobileCountryCode: s.optional(s.string()),
      mobileNetworkCode: s.optional(s.string()),
      carrierName: s.optional(s.string()),
      type: s.optional(s.string()),
      errorCode: s.optional(s.int()),
      _keysMap: {
        mobileCountryCode: "mobile_country_code",
        mobileNetworkCode: "mobile_network_code",
        carrierName: "carrier_name",
        errorCode: "error_code",
      },
    },
    { additionalProperties: s.json() },
  );

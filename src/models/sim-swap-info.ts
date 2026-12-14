import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastSimSwapInfoSchema, type LastSimSwapInfo } from "./last-sim-swap-info.js";

export type SimSwapInfo = {
  lastSimSwap?: LastSimSwapInfo;
  carrierName?: string;
  mobileCountryCode?: string;
  mobileNetworkCode?: string;
  errorCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const simSwapInfoSchema: Schema<SimSwapInfo> = s.object<SimSwapInfo>(
  {
    lastSimSwap: s.optional(s.lazy(() => lastSimSwapInfoSchema)),
    carrierName: s.optional(s.string()),
    mobileCountryCode: s.optional(s.string()),
    mobileNetworkCode: s.optional(s.string()),
    errorCode: s.optional(s.int()),
    _keysMap: {
      lastSimSwap: "last_sim_swap",
      carrierName: "carrier_name",
      mobileCountryCode: "mobile_country_code",
      mobileNetworkCode: "mobile_network_code",
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

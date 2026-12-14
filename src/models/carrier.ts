import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Carrier = {
  /** The name of the carrier. */
  carrier?: string;
  /** Total number of outbound calls for the carrier in the country. */
  totalCalls?: number;
  /** Total number of blocked outbound calls for the carrier in the country. */
  blockedCalls?: number;
  /** Percentage of blocked outbound calls for the carrier in the country. */
  blockedCallsPercentage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierSchema: Schema<Carrier> = s.object<Carrier>(
  {
    carrier: s.optional(s.string()),
    totalCalls: s.optional(s.int()),
    blockedCalls: s.optional(s.int()),
    blockedCallsPercentage: s.optional(s.float64()),
    _keysMap: {
      totalCalls: "total_calls",
      blockedCalls: "blocked_calls",
      blockedCallsPercentage: "blocked_calls_percentage",
    },
  },
  { additionalProperties: s.json() },
);

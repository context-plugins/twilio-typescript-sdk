import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  callSummaryCrelayRateStatsSchema,
  type CallSummaryCrelayRateStats,
} from "./call-summary-crelay-rate-stats.js";

export type CallSummaryCrelayTokenStats = {
  total?: number;
  tokensPerSecond?: CallSummaryCrelayRateStats;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callSummaryCrelayTokenStatsSchema: Schema<CallSummaryCrelayTokenStats> =
  s.object<CallSummaryCrelayTokenStats>(
    {
      total: s.optional(s.int()),
      tokensPerSecond: s.optional(s.lazy(() => callSummaryCrelayRateStatsSchema)),
      _keysMap: {
        tokensPerSecond: "tokens_per_second",
      },
    },
    { additionalProperties: s.json() },
  );

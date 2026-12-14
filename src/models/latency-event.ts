import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LatencyEvent = {
  /** Latency in milliseconds. */
  latencyMs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const latencyEventSchema: Schema<LatencyEvent> = s.object<LatencyEvent>(
  {
    latencyMs: s.optional(s.int()),
    _keysMap: {
      latencyMs: "latency_ms",
    },
  },
  { additionalProperties: s.json() },
);

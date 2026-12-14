import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Number of calls made in each direction. */
export type CallDirection = {
  /** Number of outbound calls */
  outbound?: number;
  /** Number of inbound calls */
  inbound?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callDirectionSchema: Schema<CallDirection> = s.object<CallDirection>(
  {
    outbound: s.optional(s.int()),
    inbound: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

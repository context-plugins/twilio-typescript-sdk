import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaptureRule = {
  /** The from address. Use '*' for wildcard. */
  from: string;
  /** The to address. Use '*' for wildcard. */
  to: string;
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captureRuleSchema: Schema<CaptureRule> = s.object<CaptureRule>(
  {
    from: s.string(),
    to: s.string(),
    metadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

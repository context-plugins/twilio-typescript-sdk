import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaptureRuleChannelSettings = {
  from: string;
  to: string;
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captureRuleChannelSettingsSchema: Schema<CaptureRuleChannelSettings> =
  s.object<CaptureRuleChannelSettings>(
    {
      from: s.string(),
      to: s.string(),
      metadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );

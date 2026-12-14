import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Defines a capture rule with from and to addresses. Supports wildcard `*` for omnidirectional
 * matching.
 */
export type ConversationsV2CaptureRule = {
  /** The from address. Use `*` for wildcard to match any from address. */
  from: string;
  /** The to address. Use `*` for wildcard to match any to address. */
  to: string;
  /**
   * Additional matching criteria for the capture rule. For voice calls, can include `callType`
   * (`PSTN`, `SIP`, and similar).
   */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsV2CaptureRuleSchema: Schema<ConversationsV2CaptureRule> =
  s.object<ConversationsV2CaptureRule>(
    {
      from: s.string(),
      to: s.string(),
      metadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );

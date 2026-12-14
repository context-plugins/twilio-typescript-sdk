import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Timeout settings for channel status transitions. */
export type ConversationsV2StatusTimeouts = {
  /** Inactivity timeout in minutes. */
  inactive?: number;
  /** Close timeout in minutes. */
  closed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2StatusTimeoutsProperties: s.Shape<ConversationsV2StatusTimeouts> = {
  inactive: s.optional(s.int()),
  closed: s.optional(s.int()),
};

export const conversationsV2StatusTimeoutsInternalSchema: Schema<ConversationsV2StatusTimeouts> =
  s.object<ConversationsV2StatusTimeouts>(conversationsV2StatusTimeoutsProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2StatusTimeoutsSchema: Schema<ConversationsV2StatusTimeouts> = s.lazySchema(() =>
  s.object<ConversationsV2StatusTimeouts>(
    {
      ...conversationsV2StatusTimeoutsProperties,
      inactive: s.optional(s.int().check(s.gte(1))),
      closed: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);

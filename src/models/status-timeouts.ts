import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusTimeouts = {
  /**
   * The inactivity timeout in minutes. For more information, see [Conversation
   * lifecycle](/docs/platform/conversations/concepts/lifecycle).
   */
  inactive?: number;
  /**
   * The close timeout in minutes. For more information, see [Conversation
   * lifecycle](/docs/platform/conversations/concepts/lifecycle).
   */
  closed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statusTimeoutsProperties: s.Shape<StatusTimeouts> = {
  inactive: s.optional(s.int()),
  closed: s.optional(s.int()),
};

export const statusTimeoutsInternalSchema: Schema<StatusTimeouts> = s.object<StatusTimeouts>(
  statusTimeoutsProperties,
  { additionalProperties: s.json() },
);

export const statusTimeoutsSchema: Schema<StatusTimeouts> = s.lazySchema(() =>
  s.object<StatusTimeouts>(
    {
      ...statusTimeoutsProperties,
      inactive: s.optional(s.int().check(s.gte(1))),
      closed: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);

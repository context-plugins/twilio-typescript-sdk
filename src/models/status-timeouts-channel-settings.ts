import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusTimeoutsChannelSettings = {
  inactive?: number;
  closed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statusTimeoutsChannelSettingsProperties: s.Shape<StatusTimeoutsChannelSettings> = {
  inactive: s.optional(s.int()),
  closed: s.optional(s.int()),
};

export const statusTimeoutsChannelSettingsInternalSchema: Schema<StatusTimeoutsChannelSettings> =
  s.object<StatusTimeoutsChannelSettings>(statusTimeoutsChannelSettingsProperties, {
    additionalProperties: s.json(),
  });

export const statusTimeoutsChannelSettingsSchema: Schema<StatusTimeoutsChannelSettings> = s.lazySchema(() =>
  s.object<StatusTimeoutsChannelSettings>(
    {
      ...statusTimeoutsChannelSettingsProperties,
      inactive: s.optional(s.int().check(s.gte(1))),
      closed: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);

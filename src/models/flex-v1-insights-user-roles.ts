import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsUserRoles = {
  /** Flex Insights roles for the user */
  roles?: string[] | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InsightsUserRolesProperties: s.Shape<FlexV1InsightsUserRoles> = {
  roles: s.optionalNullable(s.array(s.string())),
  url: s.optionalNullable(s.string()),
};

export const flexV1InsightsUserRolesInternalSchema: Schema<FlexV1InsightsUserRoles> =
  s.object<FlexV1InsightsUserRoles>(flexV1InsightsUserRolesProperties, { additionalProperties: s.json() });

export const flexV1InsightsUserRolesSchema: Schema<FlexV1InsightsUserRoles> = s.lazySchema(() =>
  s.object<FlexV1InsightsUserRoles>(
    {
      ...flexV1InsightsUserRolesProperties,
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

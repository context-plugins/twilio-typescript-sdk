import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1FlexTeam = {
  teamSid?: string | null;
  friendlyName?: string | null;
  /** @default 0 */
  memberCount?: number;
  description?: string | null;
  /** @default 0 */
  level?: number;
  parentTeamSid?: string | null;
  dateCreated?: Date | null;
  dateUpdated?: Date | null;
  /** @default 0 */
  version?: number;
  accountSid?: string | null;
  instanceSid?: string | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1FlexTeamProperties: s.Shape<FlexV1FlexTeam> = {
  teamSid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  memberCount: s.defaulted(s.int(), 0),
  description: s.optionalNullable(s.string()),
  level: s.defaulted(s.int(), 0),
  parentTeamSid: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  version: s.defaulted(s.int(), 0),
  accountSid: s.optionalNullable(s.string()),
  instanceSid: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    teamSid: "team_sid",
    friendlyName: "friendly_name",
    memberCount: "member_count",
    parentTeamSid: "parent_team_sid",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    accountSid: "account_sid",
    instanceSid: "instance_sid",
  },
};

export const flexV1FlexTeamInternalSchema: Schema<FlexV1FlexTeam> = s.object<FlexV1FlexTeam>(
  flexV1FlexTeamProperties,
  { additionalProperties: s.json() },
);

export const flexV1FlexTeamSchema: Schema<FlexV1FlexTeam> = s.lazySchema(() =>
  s.object<FlexV1FlexTeam>(
    {
      ...flexV1FlexTeamProperties,
      teamSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^QO[0-9a-fA-F]{32}$")),
      ),
      parentTeamSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^QO[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      instanceSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^GO[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

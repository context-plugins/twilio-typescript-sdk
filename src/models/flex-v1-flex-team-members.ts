import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1FlexTeamMembers = {
  flexUserSid?: string | null;
  friendlyName?: string | null;
  email?: string | null;
  workerSid?: string | null;
  teamSid?: string | null;
  instanceSid?: string | null;
  accountSid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1FlexTeamMembersProperties: s.Shape<FlexV1FlexTeamMembers> = {
  flexUserSid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  workerSid: s.optionalNullable(s.string()),
  teamSid: s.optionalNullable(s.string()),
  instanceSid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  _keysMap: {
    flexUserSid: "flex_user_sid",
    friendlyName: "friendly_name",
    workerSid: "worker_sid",
    teamSid: "team_sid",
    instanceSid: "instance_sid",
    accountSid: "account_sid",
  },
};

export const flexV1FlexTeamMembersInternalSchema: Schema<FlexV1FlexTeamMembers> =
  s.object<FlexV1FlexTeamMembers>(flexV1FlexTeamMembersProperties, { additionalProperties: s.json() });

export const flexV1FlexTeamMembersSchema: Schema<FlexV1FlexTeamMembers> = s.lazySchema(() =>
  s.object<FlexV1FlexTeamMembers>(
    {
      ...flexV1FlexTeamMembersProperties,
      flexUserSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FU[0-9a-fA-F]{32}$")),
      ),
      workerSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WK[0-9a-fA-F]{32}$")),
      ),
      teamSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^QO[0-9a-fA-F]{32}$")),
      ),
      instanceSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^GO[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

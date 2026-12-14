import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StudioV2FlowTestUser = {
  /** Unique identifier of the flow. */
  sid?: string | null;
  /** List of test user identities that can test draft versions of the flow. */
  testUsers?: string[] | null;
  /** The URL of this resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const studioV2FlowTestUserProperties: s.Shape<StudioV2FlowTestUser> = {
  sid: s.optionalNullable(s.string()),
  testUsers: s.optionalNullable(s.array(s.string())),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    testUsers: "test_users",
  },
};

export const studioV2FlowTestUserInternalSchema: Schema<StudioV2FlowTestUser> =
  s.object<StudioV2FlowTestUser>(studioV2FlowTestUserProperties, { additionalProperties: s.json() });

export const studioV2FlowTestUserSchema: Schema<StudioV2FlowTestUser> = s.lazySchema(() =>
  s.object<StudioV2FlowTestUser>(
    {
      ...studioV2FlowTestUserProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

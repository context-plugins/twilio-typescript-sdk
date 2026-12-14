import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrusthubV1Policies = {
  /** The unique string that identifies the Policy resource. */
  sid?: string | null;
  /**
   * A human-readable description that is assigned to describe the Policy resource. Examples can
   * include Primary Customer profile policy
   */
  friendlyName?: string | null;
  /** The SID of an object that holds the policy information */
  requirements?: unknown;
  /** The absolute URL of the Policy resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trusthubV1PoliciesProperties: s.Shape<TrusthubV1Policies> = {
  sid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  requirements: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    friendlyName: "friendly_name",
  },
};

export const trusthubV1PoliciesInternalSchema: Schema<TrusthubV1Policies> = s.object<TrusthubV1Policies>(
  trusthubV1PoliciesProperties,
  { additionalProperties: s.json() },
);

export const trusthubV1PoliciesSchema: Schema<TrusthubV1Policies> = s.lazySchema(() =>
  s.object<TrusthubV1Policies>(
    {
      ...trusthubV1PoliciesProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RN[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

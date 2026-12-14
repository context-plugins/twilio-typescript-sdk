import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyV2Safelist = {
  /** The unique string that we created to identify the SafeList resource. */
  sid?: string | null;
  /** The phone number in SafeList. */
  phoneNumber?: string | null;
  /** The absolute URL of the SafeList resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const verifyV2SafelistProperties: s.Shape<VerifyV2Safelist> = {
  sid: s.optionalNullable(s.string()),
  phoneNumber: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    phoneNumber: "phone_number",
  },
};

export const verifyV2SafelistInternalSchema: Schema<VerifyV2Safelist> = s.object<VerifyV2Safelist>(
  verifyV2SafelistProperties,
  { additionalProperties: s.json() },
);

export const verifyV2SafelistSchema: Schema<VerifyV2Safelist> = s.lazySchema(() =>
  s.object<VerifyV2Safelist>(
    {
      ...verifyV2SafelistProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^GN[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

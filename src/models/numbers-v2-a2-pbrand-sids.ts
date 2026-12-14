import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV2A2PBrandSids = {
  /** Sid associated with campaign's brand */
  brandRegistrationSid?: string | null;
  /** The external brand identifier (e.g., TCR Brand ID) */
  externalBrandId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV2A2PBrandSidsProperties: s.Shape<NumbersV2A2PBrandSids> = {
  brandRegistrationSid: s.optionalNullable(s.string()),
  externalBrandId: s.optionalNullable(s.string()),
};

export const numbersV2A2PBrandSidsInternalSchema: Schema<NumbersV2A2PBrandSids> =
  s.object<NumbersV2A2PBrandSids>(numbersV2A2PBrandSidsProperties, { additionalProperties: s.json() });

export const numbersV2A2PBrandSidsSchema: Schema<NumbersV2A2PBrandSids> = s.lazySchema(() =>
  s.object<NumbersV2A2PBrandSids>(
    {
      ...numbersV2A2PBrandSidsProperties,
      brandRegistrationSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BN[0-9a-f]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

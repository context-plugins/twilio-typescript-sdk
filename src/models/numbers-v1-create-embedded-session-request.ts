import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV1CreateEmbeddedSessionRequest = {
  /**
   * Theme ID for the Compliance Embeddable UI. Overrides the theme set during registration
   * creation.
   */
  themeSetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1CreateEmbeddedSessionRequestProperties: s.Shape<NumbersV1CreateEmbeddedSessionRequest> = {
  themeSetId: s.optional(s.string()),
};

export const numbersV1CreateEmbeddedSessionRequestInternalSchema: Schema<NumbersV1CreateEmbeddedSessionRequest> =
  s.object<NumbersV1CreateEmbeddedSessionRequest>(numbersV1CreateEmbeddedSessionRequestProperties, {
    additionalProperties: s.json(),
  });

export const numbersV1CreateEmbeddedSessionRequestSchema: Schema<NumbersV1CreateEmbeddedSessionRequest> =
  s.lazySchema(() =>
    s.object<NumbersV1CreateEmbeddedSessionRequest>(
      {
        ...numbersV1CreateEmbeddedSessionRequestProperties,
        themeSetId: s.optional(s.string().check(s.maxLength(255))),
      },
      { additionalProperties: s.json() },
    ),
  );

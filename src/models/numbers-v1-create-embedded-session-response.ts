import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV1CreateEmbeddedSessionResponse = {
  /** Registration identifier (BU-prefixed). */
  id: string;
  /** Session ID for the compliance embeddable. */
  sessionId: string;
  /** Ephemeral session token for the compliance embeddable. */
  sessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1CreateEmbeddedSessionResponseProperties: s.Shape<NumbersV1CreateEmbeddedSessionResponse> = {
  id: s.string(),
  sessionId: s.string(),
  sessionToken: s.string(),
};

export const numbersV1CreateEmbeddedSessionResponseInternalSchema: Schema<NumbersV1CreateEmbeddedSessionResponse> =
  s.object<NumbersV1CreateEmbeddedSessionResponse>(numbersV1CreateEmbeddedSessionResponseProperties, {
    additionalProperties: s.json(),
  });

export const numbersV1CreateEmbeddedSessionResponseSchema: Schema<NumbersV1CreateEmbeddedSessionResponse> =
  s.lazySchema(() =>
    s.object<NumbersV1CreateEmbeddedSessionResponse>(
      {
        ...numbersV1CreateEmbeddedSessionResponseProperties,
        id: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
      },
      { additionalProperties: s.json() },
    ),
  );

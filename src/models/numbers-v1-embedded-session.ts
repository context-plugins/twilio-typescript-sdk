import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV1EmbeddedSession = {
  /** Session ID for the compliance embeddable. */
  sessionId: string;
  /** Ephemeral session token for the compliance embeddable. */
  sessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numbersV1EmbeddedSessionSchema: Schema<NumbersV1EmbeddedSession> =
  s.object<NumbersV1EmbeddedSession>(
    {
      sessionId: s.string(),
      sessionToken: s.string(),
    },
    { additionalProperties: s.json() },
  );

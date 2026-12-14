import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePasskeysChallengeRequest = {
  identity?: string;
  factorSid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPasskeysChallengeRequestSchema: Schema<CreatePasskeysChallengeRequest> =
  s.object<CreatePasskeysChallengeRequest>(
    {
      identity: s.optional(s.string()),
      factorSid: s.optional(s.string()),
      _keysMap: {
        factorSid: "factor_sid",
      },
    },
    { additionalProperties: s.json() },
  );

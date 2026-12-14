import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains the information of the party requesting the user for authentication */
export type RelyingParty = {
  id?: string;
  name?: string;
  origins?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relyingPartySchema: Schema<RelyingParty> = s.object<RelyingParty>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    origins: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);

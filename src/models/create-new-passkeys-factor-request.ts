import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configSchema, type Config } from "./config.js";

export type CreateNewPasskeysFactorRequest = {
  friendlyName: string;
  identity: string;
  config?: Config;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNewPasskeysFactorRequestSchema: Schema<CreateNewPasskeysFactorRequest> =
  s.object<CreateNewPasskeysFactorRequest>(
    {
      friendlyName: s.string(),
      identity: s.string(),
      config: s.optional(s.lazy(() => configSchema)),
      _keysMap: {
        friendlyName: "friendly_name",
      },
    },
    { additionalProperties: s.json() },
  );

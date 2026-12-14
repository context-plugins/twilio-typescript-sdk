import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typesSchema, type Types } from "./types.js";

/** Content creation request body */
export type ContentCreateRequest = {
  /** User defined name of the content */
  friendlyName?: string;
  /** Key value pairs of variable name to value */
  variables?: Record<string, string>;
  /** Language code for the content */
  language: string;
  /** Content types */
  types: Types;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentCreateRequestSchema: Schema<ContentCreateRequest> = s.object<ContentCreateRequest>(
  {
    friendlyName: s.optional(s.string()),
    variables: s.optional(s.record(s.string(), s.string())),
    language: s.string(),
    types: typesSchema,
    _keysMap: {
      friendlyName: "friendly_name",
    },
  },
  { additionalProperties: s.json() },
);

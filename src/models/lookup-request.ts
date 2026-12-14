import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lookupRequestWithCorIdInternalSchema,
  lookupRequestWithCorIdSchema,
  type LookupRequestWithCorId,
} from "./lookup-request-with-cor-id.js";

export type LookupRequest = {
  phoneNumbers?: LookupRequestWithCorId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const lookupRequestProperties: s.Shape<LookupRequest> = {
  phoneNumbers: s.optional(s.array(s.lazy(() => lookupRequestWithCorIdInternalSchema))),
  _keysMap: {
    phoneNumbers: "phone_numbers",
  },
};

export const lookupRequestInternalSchema: Schema<LookupRequest> = s.object<LookupRequest>(
  lookupRequestProperties,
  { additionalProperties: s.json() },
);

export const lookupRequestSchema: Schema<LookupRequest> = s.lazySchema(() =>
  s.object<LookupRequest>(
    {
      ...lookupRequestProperties,
      phoneNumbers: s.optional(s.array(s.lazy(() => lookupRequestWithCorIdSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

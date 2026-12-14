import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lookupBatchResponseSchema, type LookupBatchResponse } from "./lookup-batch-response.js";

export type LookupResponseCreateBulkLookup = {
  phoneNumbers?: LookupBatchResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupResponseCreateBulkLookupSchema: Schema<LookupResponseCreateBulkLookup> =
  s.object<LookupResponseCreateBulkLookup>(
    {
      phoneNumbers: s.optional(s.array(s.lazy(() => lookupBatchResponseSchema))),
      _keysMap: {
        phoneNumbers: "phone_numbers",
      },
    },
    { additionalProperties: s.json() },
  );

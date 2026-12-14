import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1EndUserInternalSchema,
  trusthubV1EndUserSchema,
  type TrusthubV1EndUser,
} from "./trusthub-v1-end-user.js";

export type ListEndUserResponseTwilioTrusthub = {
  results?: TrusthubV1EndUser[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEndUserResponseTwilioTrusthubProperties: s.Shape<ListEndUserResponseTwilioTrusthub> = {
  results: s.optional(s.array(s.lazy(() => trusthubV1EndUserInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEndUserResponseTwilioTrusthubInternalSchema: Schema<ListEndUserResponseTwilioTrusthub> =
  s.object<ListEndUserResponseTwilioTrusthub>(listEndUserResponseTwilioTrusthubProperties, {
    additionalProperties: s.json(),
  });

export const listEndUserResponseTwilioTrusthubSchema: Schema<ListEndUserResponseTwilioTrusthub> =
  s.lazySchema(() =>
    s.object<ListEndUserResponseTwilioTrusthub>(
      {
        ...listEndUserResponseTwilioTrusthubProperties,
        results: s.optional(s.array(s.lazy(() => trusthubV1EndUserSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

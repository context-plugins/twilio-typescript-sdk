import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1EndUserTypeInternalSchema,
  trusthubV1EndUserTypeSchema,
  type TrusthubV1EndUserType,
} from "./trusthub-v1-end-user-type.js";

export type ListEndUserTypeResponseTwilioTrusthub = {
  endUserTypes?: TrusthubV1EndUserType[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEndUserTypeResponseTwilioTrusthubProperties: s.Shape<ListEndUserTypeResponseTwilioTrusthub> = {
  endUserTypes: s.optional(s.array(s.lazy(() => trusthubV1EndUserTypeInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    endUserTypes: "end_user_types",
  },
};

export const listEndUserTypeResponseTwilioTrusthubInternalSchema: Schema<ListEndUserTypeResponseTwilioTrusthub> =
  s.object<ListEndUserTypeResponseTwilioTrusthub>(listEndUserTypeResponseTwilioTrusthubProperties, {
    additionalProperties: s.json(),
  });

export const listEndUserTypeResponseTwilioTrusthubSchema: Schema<ListEndUserTypeResponseTwilioTrusthub> =
  s.lazySchema(() =>
    s.object<ListEndUserTypeResponseTwilioTrusthub>(
      {
        ...listEndUserTypeResponseTwilioTrusthubProperties,
        endUserTypes: s.optional(s.array(s.lazy(() => trusthubV1EndUserTypeSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

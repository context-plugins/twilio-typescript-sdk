import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceEntityInternalSchema,
  verifyV2ServiceEntitySchema,
  type VerifyV2ServiceEntity,
} from "./verify-v2-service-entity.js";

export type ListEntityResponse = {
  entities?: VerifyV2ServiceEntity[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEntityResponseProperties: s.Shape<ListEntityResponse> = {
  entities: s.optional(s.array(s.lazy(() => verifyV2ServiceEntityInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEntityResponseInternalSchema: Schema<ListEntityResponse> = s.object<ListEntityResponse>(
  listEntityResponseProperties,
  { additionalProperties: s.json() },
);

export const listEntityResponseSchema: Schema<ListEntityResponse> = s.lazySchema(() =>
  s.object<ListEntityResponse>(
    {
      ...listEntityResponseProperties,
      entities: s.optional(s.array(s.lazy(() => verifyV2ServiceEntitySchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

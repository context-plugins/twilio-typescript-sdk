import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  proxyV1ServiceSessionInternalSchema,
  proxyV1ServiceSessionSchema,
  type ProxyV1ServiceSession,
} from "./proxy-v1-service-session.js";

export type ListSessionResponse = {
  sessions?: ProxyV1ServiceSession[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSessionResponseProperties: s.Shape<ListSessionResponse> = {
  sessions: s.optional(s.array(s.lazy(() => proxyV1ServiceSessionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listSessionResponseInternalSchema: Schema<ListSessionResponse> = s.object<ListSessionResponse>(
  listSessionResponseProperties,
  { additionalProperties: s.json() },
);

export const listSessionResponseSchema: Schema<ListSessionResponse> = s.lazySchema(() =>
  s.object<ListSessionResponse>(
    {
      ...listSessionResponseProperties,
      sessions: s.optional(s.array(s.lazy(() => proxyV1ServiceSessionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1ServiceAlphaSenderInternalSchema,
  messagingV1ServiceAlphaSenderSchema,
  type MessagingV1ServiceAlphaSender,
} from "./messaging-v1-service-alpha-sender.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListAlphaSenderResponse = {
  alphaSenders?: MessagingV1ServiceAlphaSender[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAlphaSenderResponseProperties: s.Shape<ListAlphaSenderResponse> = {
  alphaSenders: s.optional(s.array(s.lazy(() => messagingV1ServiceAlphaSenderInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    alphaSenders: "alpha_senders",
  },
};

export const listAlphaSenderResponseInternalSchema: Schema<ListAlphaSenderResponse> =
  s.object<ListAlphaSenderResponse>(listAlphaSenderResponseProperties, { additionalProperties: s.json() });

export const listAlphaSenderResponseSchema: Schema<ListAlphaSenderResponse> = s.lazySchema(() =>
  s.object<ListAlphaSenderResponse>(
    {
      ...listAlphaSenderResponseProperties,
      alphaSenders: s.optional(s.array(s.lazy(() => messagingV1ServiceAlphaSenderSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

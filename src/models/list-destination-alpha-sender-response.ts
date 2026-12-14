import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1ServiceDestinationAlphaSenderInternalSchema,
  messagingV1ServiceDestinationAlphaSenderSchema,
  type MessagingV1ServiceDestinationAlphaSender,
} from "./messaging-v1-service-destination-alpha-sender.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListDestinationAlphaSenderResponse = {
  alphaSenders?: MessagingV1ServiceDestinationAlphaSender[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDestinationAlphaSenderResponseProperties: s.Shape<ListDestinationAlphaSenderResponse> = {
  alphaSenders: s.optional(s.array(s.lazy(() => messagingV1ServiceDestinationAlphaSenderInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    alphaSenders: "alpha_senders",
  },
};

export const listDestinationAlphaSenderResponseInternalSchema: Schema<ListDestinationAlphaSenderResponse> =
  s.object<ListDestinationAlphaSenderResponse>(listDestinationAlphaSenderResponseProperties, {
    additionalProperties: s.json(),
  });

export const listDestinationAlphaSenderResponseSchema: Schema<ListDestinationAlphaSenderResponse> =
  s.lazySchema(() =>
    s.object<ListDestinationAlphaSenderResponse>(
      {
        ...listDestinationAlphaSenderResponseProperties,
        alphaSenders: s.optional(s.array(s.lazy(() => messagingV1ServiceDestinationAlphaSenderSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

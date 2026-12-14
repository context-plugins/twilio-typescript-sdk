import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  messagingV1ServiceUsAppToPersonResponseInternalSchema,
  messagingV1ServiceUsAppToPersonResponseSchema,
  type MessagingV1ServiceUsAppToPersonResponse,
} from "./unions/messaging-v1-service-us-app-to-person-response.js";

export type ListUsAppToPersonResponse = {
  compliance?: MessagingV1ServiceUsAppToPersonResponse[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listUsAppToPersonResponseProperties: s.Shape<ListUsAppToPersonResponse> = {
  compliance: s.optional(s.array(s.lazy(() => messagingV1ServiceUsAppToPersonResponseInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listUsAppToPersonResponseInternalSchema: Schema<ListUsAppToPersonResponse> =
  s.object<ListUsAppToPersonResponse>(listUsAppToPersonResponseProperties, {
    additionalProperties: s.json(),
  });

export const listUsAppToPersonResponseSchema: Schema<ListUsAppToPersonResponse> = s.lazySchema(() =>
  s.object<ListUsAppToPersonResponse>(
    {
      ...listUsAppToPersonResponseProperties,
      compliance: s.optional(s.array(s.lazy(() => messagingV1ServiceUsAppToPersonResponseSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

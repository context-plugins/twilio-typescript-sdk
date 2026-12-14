import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceUserInternalSchema,
  conversationsV1ServiceServiceUserSchema,
  type ConversationsV1ServiceServiceUser,
} from "./conversations-v1-service-service-user.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceUserResponse = {
  users?: ConversationsV1ServiceServiceUser[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceUserResponseProperties: s.Shape<ListServiceUserResponse> = {
  users: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceUserInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceUserResponseInternalSchema: Schema<ListServiceUserResponse> =
  s.object<ListServiceUserResponse>(listServiceUserResponseProperties, { additionalProperties: s.json() });

export const listServiceUserResponseSchema: Schema<ListServiceUserResponse> = s.lazySchema(() =>
  s.object<ListServiceUserResponse>(
    {
      ...listServiceUserResponseProperties,
      users: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceUserSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

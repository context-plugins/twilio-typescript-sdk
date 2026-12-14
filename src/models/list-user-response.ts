import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1UserInternalSchema,
  conversationsV1UserSchema,
  type ConversationsV1User,
} from "./conversations-v1-user.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListUserResponse = {
  users?: ConversationsV1User[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listUserResponseProperties: s.Shape<ListUserResponse> = {
  users: s.optional(s.array(s.lazy(() => conversationsV1UserInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listUserResponseInternalSchema: Schema<ListUserResponse> = s.object<ListUserResponse>(
  listUserResponseProperties,
  { additionalProperties: s.json() },
);

export const listUserResponseSchema: Schema<ListUserResponse> = s.lazySchema(() =>
  s.object<ListUserResponse>(
    {
      ...listUserResponseProperties,
      users: s.optional(s.array(s.lazy(() => conversationsV1UserSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

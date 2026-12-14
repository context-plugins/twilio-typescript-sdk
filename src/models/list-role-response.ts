import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1RoleInternalSchema,
  conversationsV1RoleSchema,
  type ConversationsV1Role,
} from "./conversations-v1-role.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListRoleResponse = {
  roles?: ConversationsV1Role[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoleResponseProperties: s.Shape<ListRoleResponse> = {
  roles: s.optional(s.array(s.lazy(() => conversationsV1RoleInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRoleResponseInternalSchema: Schema<ListRoleResponse> = s.object<ListRoleResponse>(
  listRoleResponseProperties,
  { additionalProperties: s.json() },
);

export const listRoleResponseSchema: Schema<ListRoleResponse> = s.lazySchema(() =>
  s.object<ListRoleResponse>(
    {
      ...listRoleResponseProperties,
      roles: s.optional(s.array(s.lazy(() => conversationsV1RoleSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

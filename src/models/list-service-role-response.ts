import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceRoleInternalSchema,
  conversationsV1ServiceServiceRoleSchema,
  type ConversationsV1ServiceServiceRole,
} from "./conversations-v1-service-service-role.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceRoleResponse = {
  roles?: ConversationsV1ServiceServiceRole[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceRoleResponseProperties: s.Shape<ListServiceRoleResponse> = {
  roles: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceRoleInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceRoleResponseInternalSchema: Schema<ListServiceRoleResponse> =
  s.object<ListServiceRoleResponse>(listServiceRoleResponseProperties, { additionalProperties: s.json() });

export const listServiceRoleResponseSchema: Schema<ListServiceRoleResponse> = s.lazySchema(() =>
  s.object<ListServiceRoleResponse>(
    {
      ...listServiceRoleResponseProperties,
      roles: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceRoleSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

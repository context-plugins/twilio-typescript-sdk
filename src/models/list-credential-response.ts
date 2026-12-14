import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1CredentialInternalSchema,
  conversationsV1CredentialSchema,
  type ConversationsV1Credential,
} from "./conversations-v1-credential.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListCredentialResponse = {
  credentials?: ConversationsV1Credential[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCredentialResponseProperties: s.Shape<ListCredentialResponse> = {
  credentials: s.optional(s.array(s.lazy(() => conversationsV1CredentialInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listCredentialResponseInternalSchema: Schema<ListCredentialResponse> =
  s.object<ListCredentialResponse>(listCredentialResponseProperties, { additionalProperties: s.json() });

export const listCredentialResponseSchema: Schema<ListCredentialResponse> = s.lazySchema(() =>
  s.object<ListCredentialResponse>(
    {
      ...listCredentialResponseProperties,
      credentials: s.optional(s.array(s.lazy(() => conversationsV1CredentialSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

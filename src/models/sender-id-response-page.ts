import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationMetaSchema, type PaginationMeta } from "./pagination-meta.js";
import { senderIdInternalSchema, senderIdSchema, type SenderId } from "./sender-id.js";

export type SenderIdResponsePage = {
  /** List of Sender IDs. */
  results?: SenderId[];
  meta?: PaginationMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const senderIdResponsePageProperties: s.Shape<SenderIdResponsePage> = {
  results: s.optional(s.array(s.lazy(() => senderIdInternalSchema))),
  meta: s.optional(s.lazy(() => paginationMetaSchema)),
};

export const senderIdResponsePageInternalSchema: Schema<SenderIdResponsePage> =
  s.object<SenderIdResponsePage>(senderIdResponsePageProperties, { additionalProperties: s.json() });

export const senderIdResponsePageSchema: Schema<SenderIdResponsePage> = s.lazySchema(() =>
  s.object<SenderIdResponsePage>(
    {
      ...senderIdResponsePageProperties,
      results: s.optional(s.array(s.lazy(() => senderIdSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

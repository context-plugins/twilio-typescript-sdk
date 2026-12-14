import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceWebhookInternalSchema,
  verifyV2ServiceWebhookSchema,
  type VerifyV2ServiceWebhook,
} from "./verify-v2-service-webhook.js";

export type ListWebhookResponse = {
  webhooks?: VerifyV2ServiceWebhook[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWebhookResponseProperties: s.Shape<ListWebhookResponse> = {
  webhooks: s.optional(s.array(s.lazy(() => verifyV2ServiceWebhookInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listWebhookResponseInternalSchema: Schema<ListWebhookResponse> = s.object<ListWebhookResponse>(
  listWebhookResponseProperties,
  { additionalProperties: s.json() },
);

export const listWebhookResponseSchema: Schema<ListWebhookResponse> = s.lazySchema(() =>
  s.object<ListWebhookResponse>(
    {
      ...listWebhookResponseProperties,
      webhooks: s.optional(s.array(s.lazy(() => verifyV2ServiceWebhookSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

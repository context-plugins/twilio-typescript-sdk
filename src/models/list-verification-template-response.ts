import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2VerificationTemplateInternalSchema,
  verifyV2VerificationTemplateSchema,
  type VerifyV2VerificationTemplate,
} from "./verify-v2-verification-template.js";

export type ListVerificationTemplateResponse = {
  templates?: VerifyV2VerificationTemplate[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listVerificationTemplateResponseProperties: s.Shape<ListVerificationTemplateResponse> = {
  templates: s.optional(s.array(s.lazy(() => verifyV2VerificationTemplateInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listVerificationTemplateResponseInternalSchema: Schema<ListVerificationTemplateResponse> =
  s.object<ListVerificationTemplateResponse>(listVerificationTemplateResponseProperties, {
    additionalProperties: s.json(),
  });

export const listVerificationTemplateResponseSchema: Schema<ListVerificationTemplateResponse> = s.lazySchema(
  () =>
    s.object<ListVerificationTemplateResponse>(
      {
        ...listVerificationTemplateResponseProperties,
        templates: s.optional(s.array(s.lazy(() => verifyV2VerificationTemplateSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

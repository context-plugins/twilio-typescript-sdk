import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceInternalSchema,
  verifyV2ServiceSchema,
  type VerifyV2Service,
} from "./verify-v2-service.js";

export type ListServiceResponseTwilioVerify = {
  services?: VerifyV2Service[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceResponseTwilioVerifyProperties: s.Shape<ListServiceResponseTwilioVerify> = {
  services: s.optional(s.array(s.lazy(() => verifyV2ServiceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceResponseTwilioVerifyInternalSchema: Schema<ListServiceResponseTwilioVerify> =
  s.object<ListServiceResponseTwilioVerify>(listServiceResponseTwilioVerifyProperties, {
    additionalProperties: s.json(),
  });

export const listServiceResponseTwilioVerifySchema: Schema<ListServiceResponseTwilioVerify> = s.lazySchema(
  () =>
    s.object<ListServiceResponseTwilioVerify>(
      {
        ...listServiceResponseTwilioVerifyProperties,
        services: s.optional(s.array(s.lazy(() => verifyV2ServiceSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

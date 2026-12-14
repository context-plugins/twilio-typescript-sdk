import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  proxyV1ServiceInternalSchema,
  proxyV1ServiceSchema,
  type ProxyV1Service,
} from "./proxy-v1-service.js";

export type ListServiceResponseTwilioProxy = {
  services?: ProxyV1Service[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceResponseTwilioProxyProperties: s.Shape<ListServiceResponseTwilioProxy> = {
  services: s.optional(s.array(s.lazy(() => proxyV1ServiceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceResponseTwilioProxyInternalSchema: Schema<ListServiceResponseTwilioProxy> =
  s.object<ListServiceResponseTwilioProxy>(listServiceResponseTwilioProxyProperties, {
    additionalProperties: s.json(),
  });

export const listServiceResponseTwilioProxySchema: Schema<ListServiceResponseTwilioProxy> = s.lazySchema(() =>
  s.object<ListServiceResponseTwilioProxy>(
    {
      ...listServiceResponseTwilioProxyProperties,
      services: s.optional(s.array(s.lazy(() => proxyV1ServiceSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

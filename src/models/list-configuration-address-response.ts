import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ConfigurationAddressInternalSchema,
  conversationsV1ConfigurationAddressSchema,
  type ConversationsV1ConfigurationAddress,
} from "./conversations-v1-configuration-address.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConfigurationAddressResponse = {
  addressConfigurations?: ConversationsV1ConfigurationAddress[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConfigurationAddressResponseProperties: s.Shape<ListConfigurationAddressResponse> = {
  addressConfigurations: s.optional(s.array(s.lazy(() => conversationsV1ConfigurationAddressInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    addressConfigurations: "address_configurations",
  },
};

export const listConfigurationAddressResponseInternalSchema: Schema<ListConfigurationAddressResponse> =
  s.object<ListConfigurationAddressResponse>(listConfigurationAddressResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConfigurationAddressResponseSchema: Schema<ListConfigurationAddressResponse> = s.lazySchema(
  () =>
    s.object<ListConfigurationAddressResponse>(
      {
        ...listConfigurationAddressResponseProperties,
        addressConfigurations: s.optional(s.array(s.lazy(() => conversationsV1ConfigurationAddressSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

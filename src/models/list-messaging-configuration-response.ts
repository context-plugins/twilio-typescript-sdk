import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceMessagingConfigurationInternalSchema,
  verifyV2ServiceMessagingConfigurationSchema,
  type VerifyV2ServiceMessagingConfiguration,
} from "./verify-v2-service-messaging-configuration.js";

export type ListMessagingConfigurationResponse = {
  messagingConfigurations?: VerifyV2ServiceMessagingConfiguration[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMessagingConfigurationResponseProperties: s.Shape<ListMessagingConfigurationResponse> = {
  messagingConfigurations: s.optional(
    s.array(s.lazy(() => verifyV2ServiceMessagingConfigurationInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    messagingConfigurations: "messaging_configurations",
  },
};

export const listMessagingConfigurationResponseInternalSchema: Schema<ListMessagingConfigurationResponse> =
  s.object<ListMessagingConfigurationResponse>(listMessagingConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listMessagingConfigurationResponseSchema: Schema<ListMessagingConfigurationResponse> =
  s.lazySchema(() =>
    s.object<ListMessagingConfigurationResponse>(
      {
        ...listMessagingConfigurationResponseProperties,
        messagingConfigurations: s.optional(
          s.array(s.lazy(() => verifyV2ServiceMessagingConfigurationSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

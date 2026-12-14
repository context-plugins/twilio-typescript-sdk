import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Conversation configuration settings. */
export type ConfigurationV2ConversationsRequest = {
  /** A list of Conversational Intelligence configuration IDs. */
  intelligenceConfigurationIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const configurationV2ConversationsRequestProperties: s.Shape<ConfigurationV2ConversationsRequest> = {
  intelligenceConfigurationIds: s.optional(s.array(s.string())),
};

export const configurationV2ConversationsRequestInternalSchema: Schema<ConfigurationV2ConversationsRequest> =
  s.object<ConfigurationV2ConversationsRequest>(configurationV2ConversationsRequestProperties, {
    additionalProperties: s.json(),
  });

export const configurationV2ConversationsRequestSchema: Schema<ConfigurationV2ConversationsRequest> =
  s.lazySchema(() =>
    s.object<ConfigurationV2ConversationsRequest>(
      {
        ...configurationV2ConversationsRequestProperties,
        intelligenceConfigurationIds: s.optional(s.array(s.string()).check(s.maxLength(5))),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationWebhookEnumMethodSchema,
  type ConfigurationWebhookEnumMethod,
} from "./configuration-webhook-enum-method.js";
import {
  configurationWebhookEnumTargetSchema,
  type ConfigurationWebhookEnumTarget,
} from "./configuration-webhook-enum-target.js";

export type ConversationsV1ConfigurationConfigurationWebhook = {
  /**
   * The unique ID of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for
   * this conversation.
   */
  accountSid?: string | null;
  /** The HTTP method to be used when sending a webhook request. */
  method?: ConfigurationWebhookEnumMethod;
  /**
   * The list of webhook event triggers that are enabled for this Service: `onMessageAdded`,
   * `onMessageUpdated`, `onMessageRemoved`, `onMessageAdd`, `onMessageUpdate`, `onMessageRemove`,
   * `onConversationUpdated`, `onConversationRemoved`, `onConversationAdd`, `onConversationAdded`,
   * `onConversationRemove`, `onConversationUpdate`, `onConversationStateUpdated`,
   * `onParticipantAdded`, `onParticipantUpdated`, `onParticipantRemoved`, `onParticipantAdd`,
   * `onParticipantRemove`, `onParticipantUpdate`, `onDeliveryUpdated`, `onUserAdded`,
   * `onUserUpdate`, `onUserUpdated`
   */
  filters?: string[] | null;
  /** The absolute url the pre-event webhook request should be sent to. */
  preWebhookUrl?: string | null;
  /** The absolute url the post-event webhook request should be sent to. */
  postWebhookUrl?: string | null;
  /** The routing target of the webhook. Can be ordinary or route internally to Flex */
  target?: ConfigurationWebhookEnumTarget;
  /** An absolute API resource API resource URL for this webhook. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV1ConfigurationConfigurationWebhookProperties: s.Shape<ConversationsV1ConfigurationConfigurationWebhook> =
  {
    accountSid: s.optionalNullable(s.string()),
    method: s.optional(s.lazy(() => configurationWebhookEnumMethodSchema)),
    filters: s.optionalNullable(s.array(s.string())),
    preWebhookUrl: s.optionalNullable(s.string()),
    postWebhookUrl: s.optionalNullable(s.string()),
    target: s.optional(s.lazy(() => configurationWebhookEnumTargetSchema)),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      preWebhookUrl: "pre_webhook_url",
      postWebhookUrl: "post_webhook_url",
    },
  };

export const conversationsV1ConfigurationConfigurationWebhookInternalSchema: Schema<ConversationsV1ConfigurationConfigurationWebhook> =
  s.object<ConversationsV1ConfigurationConfigurationWebhook>(
    conversationsV1ConfigurationConfigurationWebhookProperties,
    { additionalProperties: s.json() },
  );

export const conversationsV1ConfigurationConfigurationWebhookSchema: Schema<ConversationsV1ConfigurationConfigurationWebhook> =
  s.lazySchema(() =>
    s.object<ConversationsV1ConfigurationConfigurationWebhook>(
      {
        ...conversationsV1ConfigurationConfigurationWebhookProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

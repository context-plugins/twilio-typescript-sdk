import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1Interaction = {
  /** The unique string created by Twilio to identify an Interaction resource, prefixed with KD. */
  sid?: string | null;
  /**
   * A JSON object that defines the Interaction’s communication channel and includes details about
   * the channel. See the [Outbound
   * SMS](https://www.twilio.com/docs/flex/developer/conversations/interactions-api/interactions#agent-initiated-outbound-interactions)
   * and [inbound
   * (API-initiated)](https://www.twilio.com/docs/flex/developer/conversations/interactions-api/interactions#api-initiated-contact)
   * Channel object examples.
   */
  channel?: unknown;
  /**
   * A JSON Object representing the routing rules for the Interaction Channel. See [Outbound SMS
   * Example](https://www.twilio.com/docs/flex/developer/conversations/interactions-api/interactions#agent-initiated-outbound-interactions)
   * for an example Routing object. The Interactions resource uses TaskRouter for all routing
   * functionality. All attributes in the Routing object on your Interaction request body are added
   * “as is” to the task. For a list of known attributes consumed by the Flex UI and/or Flex
   * Insights, see [Known Task
   * Attributes](https://www.twilio.com/docs/flex/developer/conversations/interactions-api#task-attributes).
   */
  routing?: unknown;
  url?: string | null;
  links?: Record<string, unknown> | null;
  interactionContextSid?: string | null;
  webhookTtid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InteractionProperties: s.Shape<FlexV1Interaction> = {
  sid: s.optionalNullable(s.string()),
  channel: s.optional(s.unknown()),
  routing: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  links: s.optionalNullable(s.record(s.string(), s.unknown())),
  interactionContextSid: s.optionalNullable(s.string()),
  webhookTtid: s.optionalNullable(s.string()),
  _keysMap: {
    interactionContextSid: "interaction_context_sid",
    webhookTtid: "webhook_ttid",
  },
};

export const flexV1InteractionInternalSchema: Schema<FlexV1Interaction> = s.object<FlexV1Interaction>(
  flexV1InteractionProperties,
  { additionalProperties: s.json() },
);

export const flexV1InteractionSchema: Schema<FlexV1Interaction> = s.lazySchema(() =>
  s.object<FlexV1Interaction>(
    {
      ...flexV1InteractionProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^KD[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
      interactionContextSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^HQ[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

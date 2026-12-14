import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountQueueMember = {
  /**
   * The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the Member resource
   * is associated with.
   */
  callSid?: string | null;
  /** The date that the member was enqueued, given in RFC 2822 format. */
  dateEnqueued?: string | null;
  /** This member's current position in the queue. @default 0 */
  position?: number;
  /** The URI of the resource, relative to `https://api.twilio.com`. */
  uri?: string | null;
  /** The number of seconds the member has been in the queue. @default 0 */
  waitTime?: number;
  /** The SID of the Queue the member is in. */
  queueSid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountQueueMemberProperties: s.Shape<ApiV2010AccountQueueMember> = {
  callSid: s.optionalNullable(s.string()),
  dateEnqueued: s.optionalNullable(s.string()),
  position: s.defaulted(s.int(), 0),
  uri: s.optionalNullable(s.string()),
  waitTime: s.defaulted(s.int(), 0),
  queueSid: s.optionalNullable(s.string()),
  _keysMap: {
    callSid: "call_sid",
    dateEnqueued: "date_enqueued",
    waitTime: "wait_time",
    queueSid: "queue_sid",
  },
};

export const apiV2010AccountQueueMemberInternalSchema: Schema<ApiV2010AccountQueueMember> =
  s.object<ApiV2010AccountQueueMember>(apiV2010AccountQueueMemberProperties, {
    additionalProperties: s.json(),
  });

export const apiV2010AccountQueueMemberSchema: Schema<ApiV2010AccountQueueMember> = s.lazySchema(() =>
  s.object<ApiV2010AccountQueueMember>(
    {
      ...apiV2010AccountQueueMemberProperties,
      callSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
      ),
      queueSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^QU[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  proxyV1ServiceSessionParticipantInternalSchema,
  proxyV1ServiceSessionParticipantSchema,
  type ProxyV1ServiceSessionParticipant,
} from "./proxy-v1-service-session-participant.js";

export type ListParticipantResponseTwilioProxy = {
  participants?: ProxyV1ServiceSessionParticipant[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listParticipantResponseTwilioProxyProperties: s.Shape<ListParticipantResponseTwilioProxy> = {
  participants: s.optional(s.array(s.lazy(() => proxyV1ServiceSessionParticipantInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listParticipantResponseTwilioProxyInternalSchema: Schema<ListParticipantResponseTwilioProxy> =
  s.object<ListParticipantResponseTwilioProxy>(listParticipantResponseTwilioProxyProperties, {
    additionalProperties: s.json(),
  });

export const listParticipantResponseTwilioProxySchema: Schema<ListParticipantResponseTwilioProxy> =
  s.lazySchema(() =>
    s.object<ListParticipantResponseTwilioProxy>(
      {
        ...listParticipantResponseTwilioProxyProperties,
        participants: s.optional(s.array(s.lazy(() => proxyV1ServiceSessionParticipantSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

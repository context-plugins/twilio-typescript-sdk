import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastTokenReceivedEventSchema, type LastTokenReceivedEvent } from "./last-token-received-event.js";

export type LastTokenReceivedRelayData = {
  /** Session id of the conversation relay. */
  sessionId: string;
  /** Sequence number of the event. */
  sequenceNumber: number;
  lastTokenReceived: LastTokenReceivedEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastTokenReceivedRelayDataSchema: Schema<LastTokenReceivedRelayData> =
  s.object<LastTokenReceivedRelayData>(
    {
      sessionId: s.string(),
      sequenceNumber: s.int(),
      lastTokenReceived: lastTokenReceivedEventSchema,
      _keysMap: {
        sessionId: "session_id",
        sequenceNumber: "sequence_number",
        lastTokenReceived: "last_token_received",
      },
    },
    { additionalProperties: s.json() },
  );

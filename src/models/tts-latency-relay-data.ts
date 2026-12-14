import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latencyEventSchema, type LatencyEvent } from "./latency-event.js";

export type TtsLatencyRelayData = {
  /** Session id of the conversation relay. */
  sessionId: string;
  /** Sequence number of the event. */
  sequenceNumber: number;
  ttsLatency: LatencyEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ttsLatencyRelayDataSchema: Schema<TtsLatencyRelayData> = s.object<TtsLatencyRelayData>(
  {
    sessionId: s.string(),
    sequenceNumber: s.int(),
    ttsLatency: latencyEventSchema,
    _keysMap: {
      sessionId: "session_id",
      sequenceNumber: "sequence_number",
      ttsLatency: "tts_latency",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountCallCallEvent = {
  /** Contains a dictionary representing the request of the call. */
  request?: unknown;
  /** Contains a dictionary representing the call response, including a list of the call events. */
  response?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV2010AccountCallCallEventSchema: Schema<ApiV2010AccountCallCallEvent> =
  s.object<ApiV2010AccountCallCallEvent>(
    {
      request: s.optional(s.unknown()),
      response: s.optional(s.unknown()),
    },
    { additionalProperties: s.json() },
  );

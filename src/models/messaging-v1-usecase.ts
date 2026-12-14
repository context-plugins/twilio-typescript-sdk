import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1Usecase = {
  /**
   * Human readable use case details (usecase, description and purpose) of Messaging Service Use
   * Cases.
   */
  usecases?: unknown[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagingV1UsecaseSchema: Schema<MessagingV1Usecase> = s.object<MessagingV1Usecase>(
  {
    usecases: s.optionalNullable(s.array(s.unknown())),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1ServiceUsAppToPersonUsecase = {
  /**
   * Human readable name, code, description and post_approval_required (indicates whether or not
   * post approval is required for this Use Case) of A2P Campaign Use Cases.
   */
  usAppToPersonUsecases?: unknown[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagingV1ServiceUsAppToPersonUsecaseSchema: Schema<MessagingV1ServiceUsAppToPersonUsecase> =
  s.object<MessagingV1ServiceUsAppToPersonUsecase>(
    {
      usAppToPersonUsecases: s.optionalNullable(s.array(s.unknown())),
      _keysMap: {
        usAppToPersonUsecases: "us_app_to_person_usecases",
      },
    },
    { additionalProperties: s.json() },
  );

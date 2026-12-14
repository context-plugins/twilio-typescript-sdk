import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { senderIdPurposeSchema, type SenderIdPurpose } from "./sender-id-purpose.js";

export type ValidateSenderId = {
  /** ISO 3166-1 alpha-2 standard Country Code */
  isoCountry: string;
  /** Purpose for using Sender ID */
  purpose: SenderIdPurpose;
  /** Sender ID string */
  senderId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateSenderIdSchema: Schema<ValidateSenderId> = s.object<ValidateSenderId>(
  {
    isoCountry: s.string(),
    purpose: senderIdPurposeSchema,
    senderId: s.string(),
    _keysMap: {
      isoCountry: "iso_country",
      senderId: "sender_id",
    },
  },
  { additionalProperties: s.json() },
);

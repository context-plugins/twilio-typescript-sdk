import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  numbersV1EmbeddedSessionSchema,
  type NumbersV1EmbeddedSession,
} from "./numbers-v1-embedded-session.js";

export type NumbersV1CreateEmbeddedRegistrationResponse = {
  /** Registration identifier (BU-prefixed). */
  id: string;
  /** The regulation ID for this registration. */
  regulationId: string;
  /** The regulation version. */
  regulationVersion: number;
  /** The friendly name provided in the request. */
  friendlyName: string;
  /** Registration status. Always DRAFT on creation. */
  status: string;
  /** Email address for status notifications. */
  statusNotificationEmail?: string | null;
  /** Callback URL for status webhooks. */
  statusCallbackUrl?: string | null;
  /** Additional comments. */
  comments?: string | null;
  embeddedSession: NumbersV1EmbeddedSession;
  /** Registration data echoed from the request. */
  data: Record<string, unknown>;
  /** Timestamp of creation. */
  dateCreated: Date;
  /** Timestamp of last update. */
  dateUpdated: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1CreateEmbeddedRegistrationResponseProperties: s.Shape<NumbersV1CreateEmbeddedRegistrationResponse> =
  {
    id: s.string(),
    regulationId: s.string(),
    regulationVersion: s.int(),
    friendlyName: s.string(),
    status: s.string(),
    statusNotificationEmail: s.optionalNullable(s.string()),
    statusCallbackUrl: s.optionalNullable(s.string()),
    comments: s.optionalNullable(s.string()),
    embeddedSession: numbersV1EmbeddedSessionSchema,
    data: s.record(s.string(), s.unknown()),
    dateCreated: s.dateTime(),
    dateUpdated: s.dateTime(),
  };

export const numbersV1CreateEmbeddedRegistrationResponseInternalSchema: Schema<NumbersV1CreateEmbeddedRegistrationResponse> =
  s.object<NumbersV1CreateEmbeddedRegistrationResponse>(
    numbersV1CreateEmbeddedRegistrationResponseProperties,
    { additionalProperties: s.json() },
  );

export const numbersV1CreateEmbeddedRegistrationResponseSchema: Schema<NumbersV1CreateEmbeddedRegistrationResponse> =
  s.lazySchema(() =>
    s.object<NumbersV1CreateEmbeddedRegistrationResponse>(
      {
        ...numbersV1CreateEmbeddedRegistrationResponseProperties,
        id: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        statusNotificationEmail: s.optionalNullable(s.string().check(s.email())),
      },
      { additionalProperties: s.json() },
    ),
  );

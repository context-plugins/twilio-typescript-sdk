import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyncV1ServiceSyncStreamStreamMessage = {
  /** The unique string that we created to identify the Stream Message resource. */
  sid?: string | null;
  /**
   * An arbitrary, schema-less object that contains the Stream Message body. Can be up to 4 KiB in
   * length.
   */
  data?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const syncV1ServiceSyncStreamStreamMessageProperties: s.Shape<SyncV1ServiceSyncStreamStreamMessage> = {
  sid: s.optionalNullable(s.string()),
  data: s.optional(s.unknown()),
};

export const syncV1ServiceSyncStreamStreamMessageInternalSchema: Schema<SyncV1ServiceSyncStreamStreamMessage> =
  s.object<SyncV1ServiceSyncStreamStreamMessage>(syncV1ServiceSyncStreamStreamMessageProperties, {
    additionalProperties: s.json(),
  });

export const syncV1ServiceSyncStreamStreamMessageSchema: Schema<SyncV1ServiceSyncStreamStreamMessage> =
  s.lazySchema(() =>
    s.object<SyncV1ServiceSyncStreamStreamMessage>(
      {
        ...syncV1ServiceSyncStreamStreamMessageProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^TZ[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

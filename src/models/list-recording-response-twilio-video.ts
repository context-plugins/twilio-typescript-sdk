import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1RecordingInternalSchema,
  videoV1RecordingSchema,
  type VideoV1Recording,
} from "./video-v1-recording.js";

export type ListRecordingResponseTwilioVideo = {
  recordings?: VideoV1Recording[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRecordingResponseTwilioVideoProperties: s.Shape<ListRecordingResponseTwilioVideo> = {
  recordings: s.optional(s.array(s.lazy(() => videoV1RecordingInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRecordingResponseTwilioVideoInternalSchema: Schema<ListRecordingResponseTwilioVideo> =
  s.object<ListRecordingResponseTwilioVideo>(listRecordingResponseTwilioVideoProperties, {
    additionalProperties: s.json(),
  });

export const listRecordingResponseTwilioVideoSchema: Schema<ListRecordingResponseTwilioVideo> = s.lazySchema(
  () =>
    s.object<ListRecordingResponseTwilioVideo>(
      {
        ...listRecordingResponseTwilioVideoProperties,
        recordings: s.optional(s.array(s.lazy(() => videoV1RecordingSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordingAddOnResultPayloadData = {
  /** The URL to redirect to to get the data returned by the AddOn that was previously stored. */
  redirectTo?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordingAddOnResultPayloadDataProperties: s.Shape<RecordingAddOnResultPayloadData> = {
  redirectTo: s.optionalNullable(s.string()),
  _keysMap: {
    redirectTo: "redirect_to",
  },
};

export const recordingAddOnResultPayloadDataInternalSchema: Schema<RecordingAddOnResultPayloadData> =
  s.object<RecordingAddOnResultPayloadData>(recordingAddOnResultPayloadDataProperties, {
    additionalProperties: s.json(),
  });

export const recordingAddOnResultPayloadDataSchema: Schema<RecordingAddOnResultPayloadData> = s.lazySchema(
  () =>
    s.object<RecordingAddOnResultPayloadData>(
      {
        ...recordingAddOnResultPayloadDataProperties,
        redirectTo: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);

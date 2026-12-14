import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import { videoV1RoomInternalSchema, videoV1RoomSchema, type VideoV1Room } from "./video-v1-room.js";

export type ListRoomResponse = {
  rooms?: VideoV1Room[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoomResponseProperties: s.Shape<ListRoomResponse> = {
  rooms: s.optional(s.array(s.lazy(() => videoV1RoomInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRoomResponseInternalSchema: Schema<ListRoomResponse> = s.object<ListRoomResponse>(
  listRoomResponseProperties,
  { additionalProperties: s.json() },
);

export const listRoomResponseSchema: Schema<ListRoomResponse> = s.lazySchema(() =>
  s.object<ListRoomResponse>(
    {
      ...listRoomResponseProperties,
      rooms: s.optional(s.array(s.lazy(() => videoV1RoomSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceTaskChannelInternalSchema,
  taskrouterV1WorkspaceTaskChannelSchema,
  type TaskrouterV1WorkspaceTaskChannel,
} from "./taskrouter-v1-workspace-task-channel.js";

export type ListTaskChannelResponse = {
  channels?: TaskrouterV1WorkspaceTaskChannel[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTaskChannelResponseProperties: s.Shape<ListTaskChannelResponse> = {
  channels: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskChannelInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listTaskChannelResponseInternalSchema: Schema<ListTaskChannelResponse> =
  s.object<ListTaskChannelResponse>(listTaskChannelResponseProperties, { additionalProperties: s.json() });

export const listTaskChannelResponseSchema: Schema<ListTaskChannelResponse> = s.lazySchema(() =>
  s.object<ListTaskChannelResponse>(
    {
      ...listTaskChannelResponseProperties,
      channels: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskChannelSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

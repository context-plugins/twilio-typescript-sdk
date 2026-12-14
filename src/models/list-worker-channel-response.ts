import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceWorkerWorkerChannelInternalSchema,
  taskrouterV1WorkspaceWorkerWorkerChannelSchema,
  type TaskrouterV1WorkspaceWorkerWorkerChannel,
} from "./taskrouter-v1-workspace-worker-worker-channel.js";

export type ListWorkerChannelResponse = {
  channels?: TaskrouterV1WorkspaceWorkerWorkerChannel[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWorkerChannelResponseProperties: s.Shape<ListWorkerChannelResponse> = {
  channels: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkerWorkerChannelInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listWorkerChannelResponseInternalSchema: Schema<ListWorkerChannelResponse> =
  s.object<ListWorkerChannelResponse>(listWorkerChannelResponseProperties, {
    additionalProperties: s.json(),
  });

export const listWorkerChannelResponseSchema: Schema<ListWorkerChannelResponse> = s.lazySchema(() =>
  s.object<ListWorkerChannelResponse>(
    {
      ...listWorkerChannelResponseProperties,
      channels: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkerWorkerChannelSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

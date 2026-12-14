import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceWorkerInternalSchema,
  taskrouterV1WorkspaceWorkerSchema,
  type TaskrouterV1WorkspaceWorker,
} from "./taskrouter-v1-workspace-worker.js";

export type ListWorkerResponse = {
  workers?: TaskrouterV1WorkspaceWorker[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWorkerResponseProperties: s.Shape<ListWorkerResponse> = {
  workers: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkerInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listWorkerResponseInternalSchema: Schema<ListWorkerResponse> = s.object<ListWorkerResponse>(
  listWorkerResponseProperties,
  { additionalProperties: s.json() },
);

export const listWorkerResponseSchema: Schema<ListWorkerResponse> = s.lazySchema(() =>
  s.object<ListWorkerResponse>(
    {
      ...listWorkerResponseProperties,
      workers: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkerSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

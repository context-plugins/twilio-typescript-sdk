import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { contentTextSchema, type ContentText } from "../content-text.js";
import {
  contentTranscriptionInternalSchema,
  contentTranscriptionSchema,
  type ContentTranscription,
} from "../content-transcription.js";

/** The content of the Communication using type field for discrimination. */
export type Content = ContentText | ContentTranscription;

export const contentInternalSchema: Schema<Content> = s.of<Content>(
  s.union([s.lazy(() => contentTextSchema), s.lazy(() => contentTranscriptionInternalSchema)]),
);

export const contentSchema: Schema<Content> = s.lazySchema(() =>
  s.of<Content>(s.union([s.lazy(() => contentTextSchema), s.lazy(() => contentTranscriptionSchema)])),
);

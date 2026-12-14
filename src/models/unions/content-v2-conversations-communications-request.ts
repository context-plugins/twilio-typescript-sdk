import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  contentTextV2ConversationsCommunicationsRequestSchema,
  type ContentTextV2ConversationsCommunicationsRequest,
} from "../content-text-v2-conversations-communications-request.js";
import {
  contentTranscriptionV2ConversationsCommunicationsRequestSchema,
  type ContentTranscriptionV2ConversationsCommunicationsRequest,
} from "../content-transcription-v2-conversations-communications-request.js";

/** The content of the Communication. */
export type ContentV2ConversationsCommunicationsRequest =
  | ContentTextV2ConversationsCommunicationsRequest
  | ContentTranscriptionV2ConversationsCommunicationsRequest;

export const contentV2ConversationsCommunicationsRequestSchema: Schema<ContentV2ConversationsCommunicationsRequest> =
  s.of<ContentV2ConversationsCommunicationsRequest>(
    s.union([
      s.lazy(() => contentTextV2ConversationsCommunicationsRequestSchema),
      s.lazy(() => contentTranscriptionV2ConversationsCommunicationsRequestSchema),
    ]),
  );

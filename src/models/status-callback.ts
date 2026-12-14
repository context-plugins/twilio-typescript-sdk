import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { MethodStatusCallback, methodStatusCallbackSchema } from "./method-status-callback.js";

export type StatusCallback = {
  /** The destination URL for webhooks. */
  url: string;
  /** The HTTP method used to invoke the webhook URL. @default MethodStatusCallback.Post */
  method?: MethodStatusCallback;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statusCallbackProperties: s.Shape<StatusCallback> = {
  url: s.string(),
  method: s.defaulted(methodStatusCallbackSchema, MethodStatusCallback.Post),
};

export const statusCallbackInternalSchema: Schema<StatusCallback> = s.object<StatusCallback>(
  statusCallbackProperties,
  { additionalProperties: s.json() },
);

export const statusCallbackSchema: Schema<StatusCallback> = s.lazySchema(() =>
  s.object<StatusCallback>(
    {
      ...statusCallbackProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);

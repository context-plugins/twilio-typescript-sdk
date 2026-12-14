import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  MethodStatusCallbackV2ControlPlaneConfigurationsRequest,
  methodStatusCallbackV2ControlPlaneConfigurationsRequestSchema,
} from "./method-status-callback-v2-control-plane-configurations-request.js";

export type StatusCallbackV2ControlPlaneConfigurationsRequest = {
  url: string;
  /** @default MethodStatusCallbackV2ControlPlaneConfigurationsRequest.Post */
  method?: MethodStatusCallbackV2ControlPlaneConfigurationsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statusCallbackV2ControlPlaneConfigurationsRequestProperties: s.Shape<StatusCallbackV2ControlPlaneConfigurationsRequest> =
  {
    url: s.string(),
    method: s.defaulted(
      methodStatusCallbackV2ControlPlaneConfigurationsRequestSchema,
      MethodStatusCallbackV2ControlPlaneConfigurationsRequest.Post,
    ),
  };

export const statusCallbackV2ControlPlaneConfigurationsRequestInternalSchema: Schema<StatusCallbackV2ControlPlaneConfigurationsRequest> =
  s.object<StatusCallbackV2ControlPlaneConfigurationsRequest>(
    statusCallbackV2ControlPlaneConfigurationsRequestProperties,
    { additionalProperties: s.json() },
  );

export const statusCallbackV2ControlPlaneConfigurationsRequestSchema: Schema<StatusCallbackV2ControlPlaneConfigurationsRequest> =
  s.lazySchema(() =>
    s.object<StatusCallbackV2ControlPlaneConfigurationsRequest>(
      {
        ...statusCallbackV2ControlPlaneConfigurationsRequestProperties,
        url: s.string().check(s.url()),
      },
      { additionalProperties: s.json() },
    ),
  );

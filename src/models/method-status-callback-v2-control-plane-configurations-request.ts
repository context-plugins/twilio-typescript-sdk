import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MethodStatusCallbackV2ControlPlaneConfigurationsRequest = {
  Post: "POST",
  Get: "GET",
  Put: "PUT",
  Delete: "DELETE",
  Patch: "PATCH",
} as const;
export type MethodStatusCallbackV2ControlPlaneConfigurationsRequest =
  | (typeof MethodStatusCallbackV2ControlPlaneConfigurationsRequest)[keyof typeof MethodStatusCallbackV2ControlPlaneConfigurationsRequest]
  | (string & {});

export const methodStatusCallbackV2ControlPlaneConfigurationsRequestSchema: EnumSchema<MethodStatusCallbackV2ControlPlaneConfigurationsRequest> =
  s.enumOf<MethodStatusCallbackV2ControlPlaneConfigurationsRequest>(
    MethodStatusCallbackV2ControlPlaneConfigurationsRequest,
  );

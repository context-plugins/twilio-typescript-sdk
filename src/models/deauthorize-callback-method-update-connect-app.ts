import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method to use when calling `deauthorize_callback_url`. */
export const DeauthorizeCallbackMethodUpdateConnectApp = {
  Get: "GET",
  Post: "POST",
} as const;
export type DeauthorizeCallbackMethodUpdateConnectApp =
  | (typeof DeauthorizeCallbackMethodUpdateConnectApp)[keyof typeof DeauthorizeCallbackMethodUpdateConnectApp]
  | (string & {});

export const deauthorizeCallbackMethodUpdateConnectAppSchema: EnumSchema<DeauthorizeCallbackMethodUpdateConnectApp> =
  s.enumOf<DeauthorizeCallbackMethodUpdateConnectApp>(DeauthorizeCallbackMethodUpdateConnectApp);

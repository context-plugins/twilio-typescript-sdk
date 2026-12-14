import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  incomingPhoneNumberAssignedAddOnExtensionInternalSchema,
  incomingPhoneNumberAssignedAddOnExtensionSchema,
  type IncomingPhoneNumberAssignedAddOnExtension,
} from "./incoming-phone-number-assigned-add-on-extension.js";

export type ListIncomingPhoneNumberAssignedAddOnExtensionResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  extensions?: IncomingPhoneNumberAssignedAddOnExtension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listIncomingPhoneNumberAssignedAddOnExtensionResponseProperties: s.Shape<ListIncomingPhoneNumberAssignedAddOnExtensionResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    extensions: s.optional(s.array(s.lazy(() => incomingPhoneNumberAssignedAddOnExtensionInternalSchema))),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
    },
  };

export const listIncomingPhoneNumberAssignedAddOnExtensionResponseInternalSchema: Schema<ListIncomingPhoneNumberAssignedAddOnExtensionResponse> =
  s.object<ListIncomingPhoneNumberAssignedAddOnExtensionResponse>(
    listIncomingPhoneNumberAssignedAddOnExtensionResponseProperties,
    { additionalProperties: s.json() },
  );

export const listIncomingPhoneNumberAssignedAddOnExtensionResponseSchema: Schema<ListIncomingPhoneNumberAssignedAddOnExtensionResponse> =
  s.lazySchema(() =>
    s.object<ListIncomingPhoneNumberAssignedAddOnExtensionResponse>(
      {
        ...listIncomingPhoneNumberAssignedAddOnExtensionResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        extensions: s.optional(s.array(s.lazy(() => incomingPhoneNumberAssignedAddOnExtensionSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );

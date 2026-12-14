import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberAssignedAddOnInternalSchema,
  apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberAssignedAddOnSchema,
  type ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberAssignedAddOn,
} from "./api-v2010-account-incoming-phone-number-incoming-phone-number-assigned-add-on.js";

export type ListIncomingPhoneNumberAssignedAddOnResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  assignedAddOns?: ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberAssignedAddOn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listIncomingPhoneNumberAssignedAddOnResponseProperties: s.Shape<ListIncomingPhoneNumberAssignedAddOnResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    assignedAddOns: s.optional(
      s.array(s.lazy(() => apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberAssignedAddOnInternalSchema)),
    ),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
      assignedAddOns: "assigned_add_ons",
    },
  };

export const listIncomingPhoneNumberAssignedAddOnResponseInternalSchema: Schema<ListIncomingPhoneNumberAssignedAddOnResponse> =
  s.object<ListIncomingPhoneNumberAssignedAddOnResponse>(
    listIncomingPhoneNumberAssignedAddOnResponseProperties,
    { additionalProperties: s.json() },
  );

export const listIncomingPhoneNumberAssignedAddOnResponseSchema: Schema<ListIncomingPhoneNumberAssignedAddOnResponse> =
  s.lazySchema(() =>
    s.object<ListIncomingPhoneNumberAssignedAddOnResponse>(
      {
        ...listIncomingPhoneNumberAssignedAddOnResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        assignedAddOns: s.optional(
          s.array(s.lazy(() => apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberAssignedAddOnSchema)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

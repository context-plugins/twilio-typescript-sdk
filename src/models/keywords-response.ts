import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keywordConfigurationSchema, type KeywordConfiguration } from "./keyword-configuration.js";

export type KeywordsResponse = {
  /** The SID of the account that owns this opt-out configuration */
  accountSid: string;
  /** The SID of the opt-out configuration */
  optOutSid: string;
  /** List of keyword configurations for different keyword types */
  config: KeywordConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const keywordsResponseProperties: s.Shape<KeywordsResponse> = {
  accountSid: s.string(),
  optOutSid: s.string(),
  config: s.array(s.lazy(() => keywordConfigurationSchema)),
  _keysMap: {
    accountSid: "account_sid",
    optOutSid: "opt_out_sid",
  },
};

export const keywordsResponseInternalSchema: Schema<KeywordsResponse> = s.object<KeywordsResponse>(
  keywordsResponseProperties,
  { additionalProperties: s.json() },
);

export const keywordsResponseSchema: Schema<KeywordsResponse> = s.lazySchema(() =>
  s.object<KeywordsResponse>(
    {
      ...keywordsResponseProperties,
      accountSid: s.string().check(s.pattern("^AC[0-9a-fA-F]{32}$")),
      optOutSid: s.string().check(s.pattern("^OO[0-9a-fA-F]{32}$")),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV2ChannelsSenderOfflineReasonsItems = {
  /** The error code. */
  code?: string | null;
  /** The error message. */
  message?: string | null;
  /** The URL to get more information about the error. */
  moreInfo?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV2ChannelsSenderOfflineReasonsItemsProperties: s.Shape<MessagingV2ChannelsSenderOfflineReasonsItems> =
  {
    code: s.optionalNullable(s.string()),
    message: s.optionalNullable(s.string()),
    moreInfo: s.optionalNullable(s.string()),
    _keysMap: {
      moreInfo: "more_info",
    },
  };

export const messagingV2ChannelsSenderOfflineReasonsItemsInternalSchema: Schema<MessagingV2ChannelsSenderOfflineReasonsItems> =
  s.object<MessagingV2ChannelsSenderOfflineReasonsItems>(
    messagingV2ChannelsSenderOfflineReasonsItemsProperties,
    { additionalProperties: s.json() },
  );

export const messagingV2ChannelsSenderOfflineReasonsItemsSchema: Schema<MessagingV2ChannelsSenderOfflineReasonsItems> =
  s.lazySchema(() =>
    s.object<MessagingV2ChannelsSenderOfflineReasonsItems>(
      {
        ...messagingV2ChannelsSenderOfflineReasonsItemsProperties,
        moreInfo: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

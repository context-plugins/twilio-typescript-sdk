<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConversationsV2ActionApi — operations

Accessor: `client.conversationsV2ActionApi` · Source: `src/resources/conversations-v2-action-api.ts` · 2 operations · Request and error types: namespace `ConversationsV2ActionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConversationAction

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createConversationAction(request: ConversationsV2ActionApi.CreateConversationActionRequest, options?: RequestOptions): ApiPromise<ConversationsV2Action, ConversationsV2ActionApi.CreateConversationActionError>`
- **Wire**: `POST /v2/Conversations/{ConversationId}/Actions`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationsV2Action`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ActionApi.CreateConversationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ActionApi.CreateConversationActionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conversationId` | `path` | `ConversationId` | `string` | yes |
| `body` | `body` | — | `ConversationsV2SendMessageActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2SendMessageActionRequest` | `conversationsV2SendMessageActionRequestSchema` | `src/models/conversations-v2-send-message-action-request.ts` |
| `ConversationsV2Action` | `conversationsV2ActionSchema` | `src/models/conversations-v2-action.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### fetchConversationAction

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchConversationAction(request: ConversationsV2ActionApi.FetchConversationActionRequest, options?: RequestOptions): ApiPromise<ConversationsV2Action, ConversationsV2ActionApi.FetchConversationActionError>`
- **Wire**: `GET /v2/Conversations/{ConversationId}/Actions/{ActionId}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2Action`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ActionApi.FetchConversationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ActionApi.FetchConversationActionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conversationId` | `path` | `ConversationId` | `string` | yes |
| `actionId` | `path` | `ActionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2Action` | `conversationsV2ActionSchema` | `src/models/conversations-v2-action.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |


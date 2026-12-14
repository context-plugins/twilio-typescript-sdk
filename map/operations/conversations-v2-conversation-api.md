<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConversationsV2ConversationApi — operations

Accessor: `client.conversationsV2ConversationApi` · Source: `src/resources/conversations-v2-conversation-api.ts` · 6 operations · Request and error types: namespace `ConversationsV2ConversationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConversationWithConfig

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createConversationWithConfig(request?: ConversationsV2ConversationApi.CreateConversationWithConfigRequest, options?: RequestOptions): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.CreateConversationWithConfigError>`
- **Wire**: `POST /v2/Conversations`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationsV2Conversation`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConversationApi.CreateConversationWithConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"conflictModel"` [409] `ConflictModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConversationApi.CreateConversationWithConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2ConversationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConversationsRequest` | `v2ConversationsRequestSchema` | `src/models/v2-conversations-request.ts` |
| `ConversationsV2Conversation` | `conversationsV2ConversationSchema` | `src/models/conversations-v2-conversation.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `ConflictModel` | `conflictModelSchema` | `src/models/conflict-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### deleteConversationAsync

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConversationAsync(request: ConversationsV2ConversationApi.DeleteConversationAsyncRequest, options?: RequestOptions): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConversationApi.DeleteConversationAsyncError>`
- **Wire**: `DELETE /v2/Conversations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2OperationAccepted`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConversationApi.DeleteConversationAsyncError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"conflictModel"` [409] `ConflictModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConversationApi.DeleteConversationAsyncRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2OperationAccepted` | `conversationsV2OperationAcceptedSchema` | `src/models/conversations-v2-operation-accepted.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `ConflictModel` | `conflictModelSchema` | `src/models/conflict-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### fetchConversation2

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchConversation2(request: ConversationsV2ConversationApi.FetchConversation2Request, options?: RequestOptions): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.FetchConversation2Error>`
- **Wire**: `GET /v2/Conversations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2Conversation`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConversationApi.FetchConversation2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConversationApi.FetchConversation2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2Conversation` | `conversationsV2ConversationSchema` | `src/models/conversations-v2-conversation.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### listConversationByAccount

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConversationByAccount(request?: ConversationsV2ConversationApi.ListConversationByAccountRequest, options?: RequestOptions): ApiPromise<V2ConversationsResponse, ConversationsV2ConversationApi.ListConversationByAccountError>`
- **Wire**: `GET /v2/Conversations`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2ConversationsResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConversationApi.ListConversationByAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConversationApi.ListConversationByAccountRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `status` | `query` | `StatusListConversationByAccount[]` | no | — |
| `channelId` | `query` | `string` | no | — |
| `pageSize` | `query` | `number` | no | `50` |
| `pageToken` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListConversationByAccount` | `statusListConversationByAccountSchema` | `src/models/status-list-conversation-by-account.ts` |
| `V2ConversationsResponse` | `v2ConversationsResponseSchema` | `src/models/v2-conversations-response.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### patchConversationById

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchConversationById(request: ConversationsV2ConversationApi.PatchConversationByIdRequest, options?: RequestOptions): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.PatchConversationByIdError>`
- **Wire**: `PATCH /v2/Conversations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationsV2Conversation`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConversationApi.PatchConversationByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConversationApi.PatchConversationByIdRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |
| `body` | `body` | — | `V2ConversationsRequestPatchConversationById` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConversationsRequestPatchConversationById` | `v2ConversationsRequestPatchConversationByIdSchema` | `src/models/v2-conversations-request-patch-conversation-by-id.ts` |
| `ConversationsV2Conversation` | `conversationsV2ConversationSchema` | `src/models/conversations-v2-conversation.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### updateConversationById

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateConversationById(request: ConversationsV2ConversationApi.UpdateConversationByIdRequest, options?: RequestOptions): ApiPromise<ConversationsV2Conversation, ConversationsV2ConversationApi.UpdateConversationByIdError>`
- **Wire**: `PUT /v2/Conversations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationsV2Conversation`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConversationApi.UpdateConversationByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConversationApi.UpdateConversationByIdRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |
| `body` | `body` | — | `V2ConversationsRequestUpdateConversationById` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConversationsRequestUpdateConversationById` | `v2ConversationsRequestUpdateConversationByIdSchema` | `src/models/v2-conversations-request-update-conversation-by-id.ts` |
| `ConversationsV2Conversation` | `conversationsV2ConversationSchema` | `src/models/conversations-v2-conversation.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |


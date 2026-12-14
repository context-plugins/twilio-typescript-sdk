<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConversationsV2ParticipantApi — operations

Accessor: `client.conversationsV2ParticipantApi` · Source: `src/resources/conversations-v2-participant-api.ts` · 4 operations · Request and error types: namespace `ConversationsV2ParticipantApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createParticipantInConversation

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createParticipantInConversation(request: ConversationsV2ParticipantApi.CreateParticipantInConversationRequest, options?: RequestOptions): ApiPromise<ConversationsV2Participant, ConversationsV2ParticipantApi.CreateParticipantInConversationError>`
- **Wire**: `POST /v2/Conversations/{ConversationSid}/Participants`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationsV2Participant`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ParticipantApi.CreateParticipantInConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"conflictModel"` [409] `ConflictModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ParticipantApi.CreateParticipantInConversationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conversationSid` | `path` | `ConversationSid` | `string` | yes |
| `body` | `body` | — | `V2ConversationsParticipantsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConversationsParticipantsRequest` | `v2ConversationsParticipantsRequestSchema` | `src/models/v2-conversations-participants-request.ts` |
| `ConversationsV2Participant` | `conversationsV2ParticipantSchema` | `src/models/conversations-v2-participant.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `ConflictModel` | `conflictModelSchema` | `src/models/conflict-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### fetchParticipant2

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchParticipant2(request: ConversationsV2ParticipantApi.FetchParticipant2Request, options?: RequestOptions): ApiPromise<ConversationsV2Participant, ConversationsV2ParticipantApi.FetchParticipant2Error>`
- **Wire**: `GET /v2/Conversations/{ConversationSid}/Participants/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2Participant`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ParticipantApi.FetchParticipant2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ParticipantApi.FetchParticipant2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conversationSid` | `path` | `ConversationSid` | `string` | yes |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2Participant` | `conversationsV2ParticipantSchema` | `src/models/conversations-v2-participant.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### listParticipantByConversation

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listParticipantByConversation(request: ConversationsV2ParticipantApi.ListParticipantByConversationRequest, options?: RequestOptions): ApiPromise<V2ConversationsParticipantsResponse, ConversationsV2ParticipantApi.ListParticipantByConversationError>`
- **Wire**: `GET /v2/Conversations/{ConversationSid}/Participants`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2ConversationsParticipantsResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ParticipantApi.ListParticipantByConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ParticipantApi.ListParticipantByConversationRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `conversationSid` | `path` | `ConversationSid` | `string` | yes | — |
| `pageSize` | `query` | — | `number` | no | `50` |
| `pageToken` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConversationsParticipantsResponse` | `v2ConversationsParticipantsResponseSchema` | `src/models/v2-conversations-participants-response.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### updateParticipantInConversation

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateParticipantInConversation(request: ConversationsV2ParticipantApi.UpdateParticipantInConversationRequest, options?: RequestOptions): ApiPromise<ConversationsV2Participant, ConversationsV2ParticipantApi.UpdateParticipantInConversationError>`
- **Wire**: `PUT /v2/Conversations/{ConversationSid}/Participants/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationsV2Participant`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ParticipantApi.UpdateParticipantInConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ParticipantApi.UpdateParticipantInConversationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conversationSid` | `path` | `ConversationSid` | `string` | yes |
| `sid` | `path` | `Sid` | `string` | yes |
| `body` | `body` | — | `V2ConversationsParticipantsRequestUpdateParticipantInConversation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConversationsParticipantsRequestUpdateParticipantInConversation` | `v2ConversationsParticipantsRequestUpdateParticipantInConversationSchema` | `src/models/v2-conversations-participants-request-update-participant-in-conversation.ts` |
| `ConversationsV2Participant` | `conversationsV2ParticipantSchema` | `src/models/conversations-v2-participant.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConversationsV2Operation — operations

Accessor: `client.conversationsV2Operation` · Source: `src/resources/conversations-v2-operation.ts` · 1 operation · Request and error types: namespace `ConversationsV2Operation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### fetchOperationStatus

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchOperationStatus(request: ConversationsV2Operation.FetchOperationStatusRequest, options?: RequestOptions): ApiPromise<ConversationsV2OperationStatus, ConversationsV2Operation.FetchOperationStatusError>`
- **Wire**: `GET /v2/ControlPlane/Operations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2OperationStatus`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2Operation.FetchOperationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2Operation.FetchOperationStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2OperationStatus` | `conversationsV2OperationStatusSchema` | `src/models/conversations-v2-operation-status.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |


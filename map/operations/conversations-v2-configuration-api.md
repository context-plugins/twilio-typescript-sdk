<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConversationsV2ConfigurationApi — operations

Accessor: `client.conversationsV2ConfigurationApi` · Source: `src/resources/conversations-v2-configuration-api.ts` · 5 operations · Request and error types: namespace `ConversationsV2ConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfiguration

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createConfiguration(request?: ConversationsV2ConfigurationApi.CreateConfigurationRequest, options?: RequestOptions): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConfigurationApi.CreateConfigurationError>`
- **Wire**: `POST /v2/ControlPlane/Configurations`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `ConversationsV2OperationAccepted`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConfigurationApi.CreateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"conflictModel"` [409] `ConflictModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConfigurationApi.CreateConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `V2ControlPlaneConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ControlPlaneConfigurationsRequest` | `v2ControlPlaneConfigurationsRequestSchema` | `src/models/v2-control-plane-configurations-request.ts` |
| `ConversationsV2OperationAccepted` | `conversationsV2OperationAcceptedSchema` | `src/models/conversations-v2-operation-accepted.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `ConflictModel` | `conflictModelSchema` | `src/models/conflict-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### deleteConfiguration

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConfiguration(request: ConversationsV2ConfigurationApi.DeleteConfigurationRequest, options?: RequestOptions): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConfigurationApi.DeleteConfigurationError>`
- **Wire**: `DELETE /v2/ControlPlane/Configurations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2OperationAccepted`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConfigurationApi.DeleteConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notFoundModel"` [404] `NotFoundModel` · `"conflictModel"` [409] `ConflictModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConfigurationApi.DeleteConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2OperationAccepted` | `conversationsV2OperationAcceptedSchema` | `src/models/conversations-v2-operation-accepted.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `ConflictModel` | `conflictModelSchema` | `src/models/conflict-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### fetchConfiguration2

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchConfiguration2(request: ConversationsV2ConfigurationApi.FetchConfiguration2Request, options?: RequestOptions): ApiPromise<ConversationsV2Configuration, ConversationsV2ConfigurationApi.FetchConfiguration2Error>`
- **Wire**: `GET /v2/ControlPlane/Configurations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConversationsV2Configuration`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConfigurationApi.FetchConfiguration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConfigurationApi.FetchConfiguration2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationsV2Configuration` | `conversationsV2ConfigurationSchema` | `src/models/conversations-v2-configuration.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### listConfiguration

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConfiguration(request?: ConversationsV2ConfigurationApi.ListConfigurationRequest, options?: RequestOptions): ApiPromise<V2ControlPlaneConfigurationsResponse, ConversationsV2ConfigurationApi.ListConfigurationError>`
- **Wire**: `GET /v2/ControlPlane/Configurations`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2ControlPlaneConfigurationsResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConfigurationApi.ListConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConfigurationApi.ListConfigurationRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no | `50` |
| `pageToken` | `query` | `string` | no | — |
| `memoryStoreId` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ControlPlaneConfigurationsResponse` | `v2ControlPlaneConfigurationsResponseSchema` | `src/models/v2-control-plane-configurations-response.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |

### updateConfiguration2

- **Server**: `defaultTwilioConversations` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateConfiguration2(request: ConversationsV2ConfigurationApi.UpdateConfiguration2Request, options?: RequestOptions): ApiPromise<ConversationsV2OperationAccepted, ConversationsV2ConfigurationApi.UpdateConfiguration2Error>`
- **Wire**: `PUT /v2/ControlPlane/Configurations/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `ConversationsV2OperationAccepted`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `ConversationsV2ConfigurationApi.UpdateConfiguration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestModel"` [400] `BadRequestModel` · `"notFoundModel"` [404] `NotFoundModel` · `"conflictModel"` [409] `ConflictModel` · `"tooManyRequestsModel"` [429] `TooManyRequestsModel` · `"internalServerErrorModel"` [500] `InternalServerErrorModel` · `"serviceUnavailableModel"` [503] `ServiceUnavailableModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConversationsV2ConfigurationApi.UpdateConfiguration2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `V2ControlPlaneConfigurationsRequestUpdateConfiguration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ControlPlaneConfigurationsRequestUpdateConfiguration` | `v2ControlPlaneConfigurationsRequestUpdateConfigurationSchema` | `src/models/v2-control-plane-configurations-request-update-configuration.ts` |
| `ConversationsV2OperationAccepted` | `conversationsV2OperationAcceptedSchema` | `src/models/conversations-v2-operation-accepted.ts` |
| `BadRequestModel` | `badRequestModelSchema` | `src/models/bad-request-model.ts` |
| `NotFoundModel` | `notFoundModelSchema` | `src/models/not-found-model.ts` |
| `ConflictModel` | `conflictModelSchema` | `src/models/conflict-model.ts` |
| `TooManyRequestsModel` | `tooManyRequestsModelSchema` | `src/models/too-many-requests-model.ts` |
| `InternalServerErrorModel` | `internalServerErrorModelSchema` | `src/models/internal-server-error-model.ts` |
| `ServiceUnavailableModel` | `serviceUnavailableModelSchema` | `src/models/service-unavailable-model.ts` |


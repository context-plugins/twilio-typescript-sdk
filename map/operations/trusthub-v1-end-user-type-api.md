<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrusthubV1EndUserTypeApi — operations

Accessor: `client.trusthubV1EndUserTypeApi` · Source: `src/resources/trusthub-v1-end-user-type-api.ts` · 2 operations · Request types: namespace `TrusthubV1EndUserTypeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### fetchEndUserType2

- **Server**: `defaultTwilioTrusthub` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchEndUserType2(request: TrusthubV1EndUserTypeApi.FetchEndUserType2Request, options?: RequestOptions): ApiPromise<TrusthubV1EndUserType, ApiError>`
- **Wire**: `GET /v1/EndUserTypes/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrusthubV1EndUserType`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrusthubV1EndUserTypeApi.FetchEndUserType2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrusthubV1EndUserType` | `trusthubV1EndUserTypeSchema` | `src/models/trusthub-v1-end-user-type.ts` |

### listEndUserType2

- **Server**: `defaultTwilioTrusthub` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEndUserType2(request?: TrusthubV1EndUserTypeApi.ListEndUserType2Request, options?: RequestOptions): ApiPromise<ListEndUserTypeResponseTwilioTrusthub, ApiError>`
- **Wire**: `GET /v1/EndUserTypes`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEndUserTypeResponseTwilioTrusthub`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrusthubV1EndUserTypeApi.ListEndUserType2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | `PageSize` | `number` | no |
| `page` | `query` | `Page` | `number` | no |
| `pageToken` | `query` | `PageToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEndUserTypeResponseTwilioTrusthub` | `listEndUserTypeResponseTwilioTrusthubSchema` | `src/models/list-end-user-type-response-twilio-trusthub.ts` |


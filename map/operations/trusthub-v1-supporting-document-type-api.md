<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrusthubV1SupportingDocumentTypeApi — operations

Accessor: `client.trusthubV1SupportingDocumentTypeApi` · Source: `src/resources/trusthub-v1-supporting-document-type-api.ts` · 2 operations · Request types: namespace `TrusthubV1SupportingDocumentTypeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### fetchSupportingDocumentType2

- **Server**: `defaultTwilioTrusthub` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchSupportingDocumentType2(request: TrusthubV1SupportingDocumentTypeApi.FetchSupportingDocumentType2Request, options?: RequestOptions): ApiPromise<TrusthubV1SupportingDocumentType, ApiError>`
- **Wire**: `GET /v1/SupportingDocumentTypes/{Sid}`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrusthubV1SupportingDocumentType`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrusthubV1SupportingDocumentTypeApi.FetchSupportingDocumentType2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrusthubV1SupportingDocumentType` | `trusthubV1SupportingDocumentTypeSchema` | `src/models/trusthub-v1-supporting-document-type.ts` |

### listSupportingDocumentType2

- **Server**: `defaultTwilioTrusthub` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSupportingDocumentType2(request?: TrusthubV1SupportingDocumentTypeApi.ListSupportingDocumentType2Request, options?: RequestOptions): ApiPromise<ListSupportingDocumentTypeResponseTwilioTrusthub, ApiError>`
- **Wire**: `GET /v1/SupportingDocumentTypes`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSupportingDocumentTypeResponseTwilioTrusthub`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrusthubV1SupportingDocumentTypeApi.ListSupportingDocumentType2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | `PageSize` | `number` | no |
| `page` | `query` | `Page` | `number` | no |
| `pageToken` | `query` | `PageToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSupportingDocumentTypeResponseTwilioTrusthub` | `listSupportingDocumentTypeResponseTwilioTrusthubSchema` | `src/models/list-supporting-document-type-response-twilio-trusthub.ts` |


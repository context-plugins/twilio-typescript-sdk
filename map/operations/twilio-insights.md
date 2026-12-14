<!-- Generated file — do not edit; regenerated with the SDK. -->

# TwilioInsights — operations

Accessor: `client.twilioInsights` · Source: `src/resources/twilio-insights.ts` · 3 operations · Request and error types: namespace `TwilioInsights`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQueryResults

- **Server**: `defaultTwilioInsights` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createQueryResults(request: TwilioInsights.CreateQueryResultsRequest, options?: RequestOptions): ApiPromise<InsightsQueryResponse, TwilioInsights.CreateQueryResultsError>`
- **Wire**: `POST /v3/InsightsDomains/Conversations/Query`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InsightsQueryResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `TwilioInsights.CreateQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v3InsightsDomainsConversationsQuery400ErrorModel"` [400] `V3InsightsDomainsConversationsQuery400ErrorModel` · `"v3InsightsDomainsConversationsQuery429ErrorModel"` [429] `V3InsightsDomainsConversationsQuery429ErrorModel` · `"v3InsightsDomainsConversationsQuery500ErrorModel"` [500] `V3InsightsDomainsConversationsQuery500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TwilioInsights.CreateQueryResultsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no |
| `body` | `body` | `InsightsQueryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InsightsQueryRequest` | `insightsQueryRequestSchema` | `src/models/insights-query-request.ts` |
| `InsightsQueryResponse` | `insightsQueryResponseSchema` | `src/models/insights-query-response.ts` |
| `V3InsightsDomainsConversationsQuery400ErrorModel` | `v3InsightsDomainsConversationsQuery400ErrorModelSchema` | `src/models/v3-insights-domains-conversations-query400-error-model.ts` |
| `V3InsightsDomainsConversationsQuery429ErrorModel` | `v3InsightsDomainsConversationsQuery429ErrorModelSchema` | `src/models/v3-insights-domains-conversations-query429-error-model.ts` |
| `V3InsightsDomainsConversationsQuery500ErrorModel` | `v3InsightsDomainsConversationsQuery500ErrorModelSchema` | `src/models/v3-insights-domains-conversations-query500-error-model.ts` |

### fetchMetadata

- **Server**: `defaultTwilioInsights` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchMetadata(options?: RequestOptions): ApiPromise<InsightsMetadataResponse, TwilioInsights.FetchMetadataError>`
- **Wire**: `GET /v3/InsightsDomains/Conversations/Metadata`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InsightsMetadataResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `TwilioInsights.FetchMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v3InsightsDomainsConversationsMetadata400ErrorFetchMetadata"` [400] `V3InsightsDomainsConversationsMetadata400ErrorFetchMetadata` · `"v3InsightsDomainsConversationsMetadata429ErrorFetchMetadata"` [429] `V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata` · `"v3InsightsDomainsConversationsMetadata500ErrorFetchMetadata"` [500] `V3InsightsDomainsConversationsMetadata500ErrorFetchMetadata` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `InsightsMetadataResponse` | `insightsMetadataResponseSchema` | `src/models/insights-metadata-response.ts` |
| `V3InsightsDomainsConversationsMetadata400ErrorFetchMetadata` | `v3InsightsDomainsConversationsMetadata400ErrorFetchMetadataSchema` | `src/models/v3-insights-domains-conversations-metadata400-error-fetch-metadata.ts` |
| `V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata` | `v3InsightsDomainsConversationsMetadata429ErrorFetchMetadataSchema` | `src/models/v3-insights-domains-conversations-metadata429-error-fetch-metadata.ts` |
| `V3InsightsDomainsConversationsMetadata500ErrorFetchMetadata` | `v3InsightsDomainsConversationsMetadata500ErrorFetchMetadataSchema` | `src/models/v3-insights-domains-conversations-metadata500-error-fetch-metadata.ts` |

### fetchQueryResults

- **Server**: `defaultTwilioInsights` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchQueryResults(request: TwilioInsights.FetchQueryResultsRequest, options?: RequestOptions): ApiPromise<InsightsQueryResponse, TwilioInsights.FetchQueryResultsError>`
- **Wire**: `GET /v3/InsightsDomains/Conversations/Query`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InsightsQueryResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `TwilioInsights.FetchQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v3InsightsDomainsConversationsQuery400ErrorModel"` [400] `V3InsightsDomainsConversationsQuery400ErrorModel` · `"v3InsightsDomainsConversationsQuery429ErrorModel"` [429] `V3InsightsDomainsConversationsQuery429ErrorModel` · `"v3InsightsDomainsConversationsQuery500ErrorModel"` [500] `V3InsightsDomainsConversationsQuery500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TwilioInsights.FetchQueryResultsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `pageToken` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InsightsQueryResponse` | `insightsQueryResponseSchema` | `src/models/insights-query-response.ts` |
| `V3InsightsDomainsConversationsQuery400ErrorModel` | `v3InsightsDomainsConversationsQuery400ErrorModelSchema` | `src/models/v3-insights-domains-conversations-query400-error-model.ts` |
| `V3InsightsDomainsConversationsQuery429ErrorModel` | `v3InsightsDomainsConversationsQuery429ErrorModelSchema` | `src/models/v3-insights-domains-conversations-query429-error-model.ts` |
| `V3InsightsDomainsConversationsQuery500ErrorModel` | `v3InsightsDomainsConversationsQuery500ErrorModelSchema` | `src/models/v3-insights-domains-conversations-query500-error-model.ts` |


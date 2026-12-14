<!-- Generated file — do not edit; regenerated with the SDK. -->

# StudioV2ExecutionContext — operations

Accessor: `client.studioV2ExecutionContext` · Source: `src/resources/studio-v2-execution-context.ts` · 1 operation · Request types: namespace `StudioV2ExecutionContext`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### fetchExecutionContext2

- **Server**: `defaultTwilioStudio` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchExecutionContext2(request: StudioV2ExecutionContext.FetchExecutionContext2Request, options?: RequestOptions): ApiPromise<StudioV2FlowExecutionExecutionContext, ApiError>`
- **Wire**: `GET /v2/Flows/{FlowSid}/Executions/{ExecutionSid}/Context`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StudioV2FlowExecutionExecutionContext`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `StudioV2ExecutionContext.FetchExecutionContext2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowSid` | `path` | `FlowSid` | `string` | yes |
| `executionSid` | `path` | `ExecutionSid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StudioV2FlowExecutionExecutionContext` | `studioV2FlowExecutionExecutionContextSchema` | `src/models/studio-v2-flow-execution-execution-context.ts` |


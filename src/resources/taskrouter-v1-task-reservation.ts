import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  conferenceRecordingStatusCallbackMethodSchema,
  type ConferenceRecordingStatusCallbackMethod,
} from "../models/conference-recording-status-callback-method.js";
import {
  conferenceStatusCallbackMethodSchema,
  type ConferenceStatusCallbackMethod,
} from "../models/conference-status-callback-method.js";
import {
  listTaskReservationResponseInternalSchema,
  type ListTaskReservationResponse,
} from "../models/list-task-reservation-response.js";
import {
  recordingStatusCallbackMethodCreateParticipantSchema,
  type RecordingStatusCallbackMethodCreateParticipant,
} from "../models/recording-status-callback-method-create-participant.js";
import {
  statusCallbackMethodVariantXpqrofSchema,
  type StatusCallbackMethodVariantXpqrof,
} from "../models/status-callback-method-variant-xpqrof.js";
import {
  taskReservationEnumCallStatusSchema,
  type TaskReservationEnumCallStatus,
} from "../models/task-reservation-enum-call-status.js";
import {
  taskReservationEnumConferenceEventSchema,
  type TaskReservationEnumConferenceEvent,
} from "../models/task-reservation-enum-conference-event.js";
import {
  taskReservationEnumStatusSchema,
  type TaskReservationEnumStatus,
} from "../models/task-reservation-enum-status.js";
import {
  taskReservationEnumSupervisorModeSchema,
  type TaskReservationEnumSupervisorMode,
} from "../models/task-reservation-enum-supervisor-mode.js";
import {
  taskrouterV1WorkspaceTaskTaskReservationInternalSchema,
  type TaskrouterV1WorkspaceTaskTaskReservation,
} from "../models/taskrouter-v1-workspace-task-task-reservation.js";
import { waitMethodSchema, type WaitMethod } from "../models/wait-method.js";
import type { Servers } from "../servers.js";

export class TaskrouterV1TaskReservation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Tasks reserved for workers
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  fetchTaskReservation(
    request: TaskrouterV1TaskReservation.FetchTaskReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<TaskrouterV1WorkspaceTaskTaskReservation, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTaskrouter(
          "/v1/Workspaces/{WorkspaceSid}/Tasks/{TaskSid}/Reservations/{Sid}",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "WorkspaceSid", value: request.workspaceSid, schema: s.string() },
          { name: "TaskSid", value: request.taskSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: taskrouterV1WorkspaceTaskTaskReservationInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Tasks reserved for workers
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTaskReservation(
    request: TaskrouterV1TaskReservation.ListTaskReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTaskReservationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTaskrouter(
          "/v1/Workspaces/{WorkspaceSid}/Tasks/{TaskSid}/Reservations",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "WorkspaceSid", value: request.workspaceSid, schema: s.string() },
          { name: "TaskSid", value: request.taskSid, schema: s.string() },
        ],
        query: [
          {
            name: "ReservationStatus",
            value: request.reservationStatus,
            schema: s.optional(s.lazy(() => taskReservationEnumStatusSchema)),
          },
          { name: "WorkerSid", value: request.workerSid, schema: s.optional(s.string()) },
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTaskReservationResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Tasks reserved for workers
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link TwilioSdkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTaskReservation(
    request: TaskrouterV1TaskReservation.UpdateTaskReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<TaskrouterV1WorkspaceTaskTaskReservation, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTwilioTaskrouter(
          "/v1/Workspaces/{WorkspaceSid}/Tasks/{TaskSid}/Reservations/{Sid}",
        ),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "WorkspaceSid", value: request.workspaceSid, schema: s.string() },
          { name: "TaskSid", value: request.taskSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "If-Match", value: request.ifMatch, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "ReservationStatus",
              value: request.reservationStatus,
              schema: s.optional(s.lazy(() => taskReservationEnumStatusSchema)),
            },
            { name: "WorkerActivitySid", value: request.workerActivitySid, schema: s.optional(s.string()) },
            { name: "Instruction", value: request.instruction, schema: s.optional(s.string()) },
            {
              name: "DequeuePostWorkActivitySid",
              value: request.dequeuePostWorkActivitySid,
              schema: s.optional(s.string()),
            },
            { name: "DequeueFrom", value: request.dequeueFrom, schema: s.optional(s.string()) },
            { name: "DequeueRecord", value: request.dequeueRecord, schema: s.optional(s.string()) },
            { name: "DequeueTimeout", value: request.dequeueTimeout, schema: s.optional(s.int()) },
            { name: "DequeueTo", value: request.dequeueTo, schema: s.optional(s.string()) },
            {
              name: "DequeueStatusCallbackUrl",
              value: request.dequeueStatusCallbackUrl,
              schema: s.optional(s.string()),
            },
            { name: "CallFrom", value: request.callFrom, schema: s.optional(s.string()) },
            { name: "CallRecord", value: request.callRecord, schema: s.optional(s.string()) },
            { name: "CallTimeout", value: request.callTimeout, schema: s.optional(s.int()) },
            { name: "CallTo", value: request.callTo, schema: s.optional(s.string()) },
            { name: "CallUrl", value: request.callUrl, schema: s.optional(s.string()) },
            {
              name: "CallStatusCallbackUrl",
              value: request.callStatusCallbackUrl,
              schema: s.optional(s.string()),
            },
            { name: "CallAccept", value: request.callAccept, schema: s.optional(s.boolean()) },
            { name: "RedirectCallSid", value: request.redirectCallSid, schema: s.optional(s.string()) },
            { name: "RedirectAccept", value: request.redirectAccept, schema: s.optional(s.boolean()) },
            { name: "RedirectUrl", value: request.redirectUrl, schema: s.optional(s.string()) },
            { name: "To", value: request.to, schema: s.optional(s.string()) },
            { name: "From", value: request.from, schema: s.optional(s.string()) },
            { name: "StatusCallback", value: request.statusCallback, schema: s.optional(s.string()) },
            {
              name: "StatusCallbackMethod",
              value: request.statusCallbackMethod,
              schema: s.optional(s.lazy(() => statusCallbackMethodVariantXpqrofSchema)),
            },
            {
              name: "StatusCallbackEvent",
              value: request.statusCallbackEvent,
              schema: s.optional(s.array(s.lazy(() => taskReservationEnumCallStatusSchema))),
            },
            { name: "Timeout", value: request.timeout, schema: s.optional(s.int()) },
            { name: "Record", value: request.record, schema: s.optional(s.boolean()) },
            { name: "Muted", value: request.muted, schema: s.optional(s.boolean()) },
            { name: "Beep", value: request.beep, schema: s.optional(s.string()) },
            {
              name: "StartConferenceOnEnter",
              value: request.startConferenceOnEnter,
              schema: s.optional(s.boolean()),
            },
            {
              name: "EndConferenceOnExit",
              value: request.endConferenceOnExit,
              schema: s.optional(s.boolean()),
            },
            { name: "WaitUrl", value: request.waitUrl, schema: s.optional(s.string()) },
            {
              name: "WaitMethod",
              value: request.waitMethod,
              schema: s.optional(s.lazy(() => waitMethodSchema)),
            },
            { name: "EarlyMedia", value: request.earlyMedia, schema: s.optional(s.boolean()) },
            { name: "MaxParticipants", value: request.maxParticipants, schema: s.optional(s.int()) },
            {
              name: "ConferenceStatusCallback",
              value: request.conferenceStatusCallback,
              schema: s.optional(s.string()),
            },
            {
              name: "ConferenceStatusCallbackMethod",
              value: request.conferenceStatusCallbackMethod,
              schema: s.optional(s.lazy(() => conferenceStatusCallbackMethodSchema)),
            },
            {
              name: "ConferenceStatusCallbackEvent",
              value: request.conferenceStatusCallbackEvent,
              schema: s.optional(s.array(s.lazy(() => taskReservationEnumConferenceEventSchema))),
            },
            { name: "ConferenceRecord", value: request.conferenceRecord, schema: s.optional(s.string()) },
            { name: "ConferenceTrim", value: request.conferenceTrim, schema: s.optional(s.string()) },
            { name: "RecordingChannels", value: request.recordingChannels, schema: s.optional(s.string()) },
            {
              name: "RecordingStatusCallback",
              value: request.recordingStatusCallback,
              schema: s.optional(s.string()),
            },
            {
              name: "RecordingStatusCallbackMethod",
              value: request.recordingStatusCallbackMethod,
              schema: s.optional(s.lazy(() => recordingStatusCallbackMethodCreateParticipantSchema)),
            },
            {
              name: "ConferenceRecordingStatusCallback",
              value: request.conferenceRecordingStatusCallback,
              schema: s.optional(s.string()),
            },
            {
              name: "ConferenceRecordingStatusCallbackMethod",
              value: request.conferenceRecordingStatusCallbackMethod,
              schema: s.optional(s.lazy(() => conferenceRecordingStatusCallbackMethodSchema)),
            },
            { name: "Region", value: request.region, schema: s.optional(s.string()) },
            { name: "SipAuthUsername", value: request.sipAuthUsername, schema: s.optional(s.string()) },
            { name: "SipAuthPassword", value: request.sipAuthPassword, schema: s.optional(s.string()) },
            {
              name: "DequeueStatusCallbackEvent",
              value: request.dequeueStatusCallbackEvent,
              schema: s.optional(s.array(s.string())),
            },
            {
              name: "PostWorkActivitySid",
              value: request.postWorkActivitySid,
              schema: s.optional(s.string()),
            },
            {
              name: "SupervisorMode",
              value: request.supervisorMode,
              schema: s.optional(s.lazy(() => taskReservationEnumSupervisorModeSchema)),
            },
            { name: "Supervisor", value: request.supervisor, schema: s.optional(s.string()) },
            {
              name: "EndConferenceOnCustomerExit",
              value: request.endConferenceOnCustomerExit,
              schema: s.optional(s.boolean()),
            },
            {
              name: "BeepOnCustomerEntrance",
              value: request.beepOnCustomerEntrance,
              schema: s.optional(s.boolean()),
            },
            { name: "JitterBufferSize", value: request.jitterBufferSize, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: taskrouterV1WorkspaceTaskTaskReservationInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace TaskrouterV1TaskReservation {
  export type FetchTaskReservationRequest = {
    /** The SID of the Workspace with the TaskReservation resource to fetch. */
    workspaceSid: string;
    /** The SID of the reserved Task resource with the TaskReservation resource to fetch. */
    taskSid: string;
    /** The SID of the TaskReservation resource to fetch. */
    sid: string;
  };

  export const fetchTaskReservationRequestSchema: Schema<FetchTaskReservationRequest> = s.lazySchema(() =>
    s.object<FetchTaskReservationRequest>({
      workspaceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
      taskSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WT[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WR[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListTaskReservationRequest = {
    /** The SID of the Workspace with the TaskReservation resources to read. */
    workspaceSid: string;
    /** The SID of the reserved Task resource with the TaskReservation resources to read. */
    taskSid: string;
    /**
     * Returns the list of reservations for a task with a specified ReservationStatus. Can be:
     * `pending`, `accepted`, `rejected`, or `timeout`.
     */
    reservationStatus?: TaskReservationEnumStatus;
    /** The SID of the reserved Worker resource to read. */
    workerSid?: string;
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listTaskReservationRequestSchema: Schema<ListTaskReservationRequest> = s.lazySchema(() =>
    s.object<ListTaskReservationRequest>({
      workspaceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
      taskSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WT[0-9a-fA-F]{32}$")),
      reservationStatus: s.optional(s.lazy(() => taskReservationEnumStatusSchema)),
      workerSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WK[0-9a-fA-F]{32}$")),
      ),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );

  export type UpdateTaskReservationRequest = {
    /** The SID of the Workspace with the TaskReservation resources to update. */
    workspaceSid: string;
    /** The SID of the reserved Task resource with the TaskReservation resources to update. */
    taskSid: string;
    /** The SID of the TaskReservation resource to update. */
    sid: string;
    /** The If-Match HTTP request header */
    ifMatch?: string;
    /**
     * The current status of the reservation. Can be: `pending`, `accepted`, `rejected`, or
     * `timeout`.
     */
    reservationStatus?: TaskReservationEnumStatus;
    /** The new worker activity SID if rejecting a reservation. */
    workerActivitySid?: string;
    /** The assignment instruction for reservation. */
    instruction?: string;
    /** The SID of the Activity resource to start after executing a Dequeue instruction. */
    dequeuePostWorkActivitySid?: string;
    /** The Caller ID of the call to the worker when executing a Dequeue instruction. */
    dequeueFrom?: string;
    /**
     * Whether to record both legs of a call when executing a Dequeue instruction or which leg to
     * record.
     */
    dequeueRecord?: string;
    /** Timeout for call when executing a Dequeue instruction. */
    dequeueTimeout?: number;
    /**
     * The Contact URI of the worker when executing a Dequeue instruction. Can be the URI of the
     * Twilio Client, the SIP URI for Programmable SIP, or the
     * [E.164](https://www.twilio.com/docs/glossary/what-e164) formatted phone number, depending on
     * the destination.
     */
    dequeueTo?: string;
    /** The Callback URL for completed call event when executing a Dequeue instruction. */
    dequeueStatusCallbackUrl?: string;
    /** The Caller ID of the outbound call when executing a Call instruction. */
    callFrom?: string;
    /**
     * Whether to record both legs of a call when executing a Call instruction or which leg to
     * record.
     */
    callRecord?: string;
    /** Timeout for call when executing a Call instruction. */
    callTimeout?: number;
    /**
     * The Contact URI of the worker when executing a Call instruction. Can be the URI of the Twilio
     * Client, the SIP URI for Programmable SIP, or the
     * [E.164](https://www.twilio.com/docs/glossary/what-e164) formatted phone number, depending on
     * the destination.
     */
    callTo?: string;
    /** TwiML URI executed on answering the worker's leg as a result of the Call instruction. */
    callUrl?: string;
    /** The URL to call for the completed call event when executing a Call instruction. */
    callStatusCallbackUrl?: string;
    /** Whether to accept a reservation when executing a Call instruction. */
    callAccept?: boolean;
    /** The Call SID of the call parked in the queue when executing a Redirect instruction. */
    redirectCallSid?: string;
    /** Whether the reservation should be accepted when executing a Redirect instruction. */
    redirectAccept?: boolean;
    /** TwiML URI to redirect the call to when executing the Redirect instruction. */
    redirectUrl?: string;
    /**
     * The Contact URI of the worker when executing a Conference instruction. Can be the URI of the
     * Twilio Client, the SIP URI for Programmable SIP, or the
     * [E.164](https://www.twilio.com/docs/glossary/what-e164) formatted phone number, depending on
     * the destination.
     */
    to?: string;
    /** The Caller ID of the call to the worker when executing a Conference instruction. */
    from?: string;
    /**
     * The URL we should call using the `status_callback_method` to send status information to your
     * application.
     */
    statusCallback?: string;
    /**
     * The HTTP method we should use to call `status_callback`. Can be: `POST` or `GET` and the
     * default is `POST`.
     */
    statusCallbackMethod?: StatusCallbackMethodVariantXpqrof;
    /**
     * The call progress events that we will send to `status_callback`. Can be: `initiated`,
     * `ringing`, `answered`, or `completed`.
     */
    statusCallbackEvent?: TaskReservationEnumCallStatus[];
    /** Timeout for call when executing a Conference instruction. */
    timeout?: number;
    /**
     * Whether to record the participant and their conferences, including the time between
     * conferences. The default is `false`.
     */
    record?: boolean;
    /** Whether the agent is muted in the conference. The default is `false`. */
    muted?: boolean;
    /**
     * Whether to play a notification beep when the participant joins or when to play a beep. Can
     * be: `true`, `false`, `onEnter`, or `onExit`. The default value is `true`.
     */
    beep?: string;
    /**
     * Whether to start the conference when the participant joins, if it has not already started.
     * The default is `true`. If `false` and the conference has not started, the participant is
     * muted and hears background music until another participant starts the conference.
     */
    startConferenceOnEnter?: boolean;
    /** Whether to end the conference when the agent leaves. */
    endConferenceOnExit?: boolean;
    /**
     * The URL we should call using the `wait_method` for the music to play while participants are
     * waiting for the conference to start. The default value is the URL of our standard hold music.
     * [Learn more about hold music](https://www.twilio.com/labs/twimlets/holdmusic).
     */
    waitUrl?: string;
    /**
     * The HTTP method we should use to call `wait_url`. Can be `GET` or `POST` and the default is
     * `POST`. When using a static audio file, this should be `GET` so that we can cache the file.
     */
    waitMethod?: WaitMethod;
    /**
     * Whether to allow an agent to hear the state of the outbound call, including ringing or
     * disconnect messages. The default is `true`.
     */
    earlyMedia?: boolean;
    /**
     * The maximum number of participants in the conference. Can be a positive integer from `2` to
     * `250`. The default value is `250`.
     */
    maxParticipants?: number;
    /**
     * The URL we should call using the `conference_status_callback_method` when the conference
     * events in `conference_status_callback_event` occur. Only the value set by the first
     * participant to join the conference is used. Subsequent `conference_status_callback` values
     * are ignored.
     */
    conferenceStatusCallback?: string;
    /**
     * The HTTP method we should use to call `conference_status_callback`. Can be: `GET` or `POST`
     * and defaults to `POST`.
     */
    conferenceStatusCallbackMethod?: ConferenceStatusCallbackMethod;
    /**
     * The conference status events that we will send to `conference_status_callback`. Can be:
     * `start`, `end`, `join`, `leave`, `mute`, `hold`, `speaker`.
     */
    conferenceStatusCallbackEvent?: TaskReservationEnumConferenceEvent[];
    /**
     * Whether to record the conference the participant is joining or when to record the conference.
     * Can be: `true`, `false`, `record-from-start`, and `do-not-record`. The default value is
     * `false`.
     */
    conferenceRecord?: string;
    /**
     * How to trim the leading and trailing silence from your recorded conference audio files. Can
     * be: `trim-silence` or `do-not-trim` and defaults to `trim-silence`.
     */
    conferenceTrim?: string;
    /**
     * The recording channels for the final recording. Can be: `mono` or `dual` and the default is
     * `mono`.
     */
    recordingChannels?: string;
    /**
     * The URL that we should call using the `recording_status_callback_method` when the recording
     * status changes.
     */
    recordingStatusCallback?: string;
    /**
     * The HTTP method we should use when we call `recording_status_callback`. Can be: `GET` or
     * `POST` and defaults to `POST`.
     */
    recordingStatusCallbackMethod?: RecordingStatusCallbackMethodCreateParticipant;
    /**
     * The URL we should call using the `conference_recording_status_callback_method` when the
     * conference recording is available.
     */
    conferenceRecordingStatusCallback?: string;
    /**
     * The HTTP method we should use to call `conference_recording_status_callback`. Can be: `GET`
     * or `POST` and defaults to `POST`.
     */
    conferenceRecordingStatusCallbackMethod?: ConferenceRecordingStatusCallbackMethod;
    /**
     * The
     * [region](https://support.twilio.com/hc/en-us/articles/223132167-How-global-low-latency-routing-and-region-selection-work-for-conferences-and-Client-calls)
     * where we should mix the recorded audio. Can be:`us1`, `us2`, `ie1`, `de1`, `sg1`, `br1`,
     * `au1`, or `jp1`.
     */
    region?: string;
    /** The SIP username used for authentication. */
    sipAuthUsername?: string;
    /** The SIP password for authentication. */
    sipAuthPassword?: string;
    /** The Call progress events sent via webhooks as a result of a Dequeue instruction. */
    dequeueStatusCallbackEvent?: string[];
    /** The new worker activity SID after executing a Conference instruction. */
    postWorkActivitySid?: string;
    supervisorMode?: TaskReservationEnumSupervisorMode;
    /** The Supervisor SID/URI when executing the Supervise instruction. */
    supervisor?: string;
    /** Whether to end the conference when the customer leaves. */
    endConferenceOnCustomerExit?: boolean;
    /** Whether to play a notification beep when the customer joins. */
    beepOnCustomerEntrance?: boolean;
    /** The jitter buffer size for conference. Can be: `small`, `medium`, `large`, `off`. */
    jitterBufferSize?: string;
  };

  export const updateTaskReservationRequestSchema: Schema<UpdateTaskReservationRequest> = s.lazySchema(() =>
    s.object<UpdateTaskReservationRequest>({
      workspaceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
      taskSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WT[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WR[0-9a-fA-F]{32}$")),
      ifMatch: s.optional(s.string()),
      reservationStatus: s.optional(s.lazy(() => taskReservationEnumStatusSchema)),
      workerActivitySid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WA[0-9a-fA-F]{32}$")),
      ),
      instruction: s.optional(s.string()),
      dequeuePostWorkActivitySid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WA[0-9a-fA-F]{32}$")),
      ),
      dequeueFrom: s.optional(s.string()),
      dequeueRecord: s.optional(s.string()),
      dequeueTimeout: s.optional(s.int()),
      dequeueTo: s.optional(s.string()),
      dequeueStatusCallbackUrl: s.optional(s.string().check(s.url())),
      callFrom: s.optional(s.string()),
      callRecord: s.optional(s.string()),
      callTimeout: s.optional(s.int()),
      callTo: s.optional(s.string()),
      callUrl: s.optional(s.string().check(s.url())),
      callStatusCallbackUrl: s.optional(s.string().check(s.url())),
      callAccept: s.optional(s.boolean()),
      redirectCallSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
      ),
      redirectAccept: s.optional(s.boolean()),
      redirectUrl: s.optional(s.string().check(s.url())),
      to: s.optional(s.string()),
      from: s.optional(s.string()),
      statusCallback: s.optional(s.string().check(s.url())),
      statusCallbackMethod: s.optional(s.lazy(() => statusCallbackMethodVariantXpqrofSchema)),
      statusCallbackEvent: s.optional(s.array(s.lazy(() => taskReservationEnumCallStatusSchema))),
      timeout: s.optional(s.int()),
      record: s.optional(s.boolean()),
      muted: s.optional(s.boolean()),
      beep: s.optional(s.string()),
      startConferenceOnEnter: s.optional(s.boolean()),
      endConferenceOnExit: s.optional(s.boolean()),
      waitUrl: s.optional(s.string().check(s.url())),
      waitMethod: s.optional(s.lazy(() => waitMethodSchema)),
      earlyMedia: s.optional(s.boolean()),
      maxParticipants: s.optional(s.int()),
      conferenceStatusCallback: s.optional(s.string().check(s.url())),
      conferenceStatusCallbackMethod: s.optional(s.lazy(() => conferenceStatusCallbackMethodSchema)),
      conferenceStatusCallbackEvent: s.optional(
        s.array(s.lazy(() => taskReservationEnumConferenceEventSchema)),
      ),
      conferenceRecord: s.optional(s.string()),
      conferenceTrim: s.optional(s.string()),
      recordingChannels: s.optional(s.string()),
      recordingStatusCallback: s.optional(s.string().check(s.url())),
      recordingStatusCallbackMethod: s.optional(
        s.lazy(() => recordingStatusCallbackMethodCreateParticipantSchema),
      ),
      conferenceRecordingStatusCallback: s.optional(s.string().check(s.url())),
      conferenceRecordingStatusCallbackMethod: s.optional(
        s.lazy(() => conferenceRecordingStatusCallbackMethodSchema),
      ),
      region: s.optional(s.string()),
      sipAuthUsername: s.optional(s.string()),
      sipAuthPassword: s.optional(s.string()),
      dequeueStatusCallbackEvent: s.optional(s.array(s.string())),
      postWorkActivitySid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WA[0-9a-fA-F]{32}$")),
      ),
      supervisorMode: s.optional(s.lazy(() => taskReservationEnumSupervisorModeSchema)),
      supervisor: s.optional(s.string()),
      endConferenceOnCustomerExit: s.optional(s.boolean()),
      beepOnCustomerEntrance: s.optional(s.boolean()),
      jitterBufferSize: s.optional(s.string()),
    }),
  );
}

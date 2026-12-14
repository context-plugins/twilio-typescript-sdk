import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { listEventResponseInternalSchema, type ListEventResponse } from "../models/list-event-response.js";
import {
  taskrouterV1WorkspaceEventInternalSchema,
  type TaskrouterV1WorkspaceEvent,
} from "../models/taskrouter-v1-workspace-event.js";
import type { Servers } from "../servers.js";

export class TaskrouterV1Event {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  fetchEvent(
    request: TaskrouterV1Event.FetchEventRequest,
    options?: RequestOptions,
  ): ApiPromise<TaskrouterV1WorkspaceEvent, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTaskrouter("/v1/Workspaces/{WorkspaceSid}/Events/{Sid}"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [
          { name: "WorkspaceSid", value: request.workspaceSid, schema: s.string() },
          { name: "Sid", value: request.sid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: taskrouterV1WorkspaceEventInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  listEvent(
    request: TaskrouterV1Event.ListEventRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEventResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultTwilioTaskrouter("/v1/Workspaces/{WorkspaceSid}/Events"),
        auth: this.#auth.accountSidAuthToken,
        pathParams: [{ name: "WorkspaceSid", value: request.workspaceSid, schema: s.string() }],
        query: [
          { name: "EndDate", value: request.endDate, schema: s.optional(s.dateTime()) },
          { name: "EventType", value: request.eventType, schema: s.optional(s.string()) },
          { name: "Minutes", value: request.minutes, schema: s.optional(s.int()) },
          { name: "ReservationSid", value: request.reservationSid, schema: s.optional(s.string()) },
          { name: "StartDate", value: request.startDate, schema: s.optional(s.dateTime()) },
          { name: "TaskQueueSid", value: request.taskQueueSid, schema: s.optional(s.string()) },
          { name: "TaskSid", value: request.taskSid, schema: s.optional(s.string()) },
          { name: "WorkerSid", value: request.workerSid, schema: s.optional(s.string()) },
          { name: "WorkflowSid", value: request.workflowSid, schema: s.optional(s.string()) },
          { name: "TaskChannel", value: request.taskChannel, schema: s.optional(s.string()) },
          { name: "Sid", value: request.sid, schema: s.optional(s.string()) },
          { name: "PageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "Page", value: request.page, schema: s.optional(s.int()) },
          { name: "PageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace TaskrouterV1Event {
  export type FetchEventRequest = {
    /** The SID of the Workspace with the Event to fetch. */
    workspaceSid: string;
    /** The SID of the Event resource to fetch. */
    sid: string;
  };

  export const fetchEventRequestSchema: Schema<FetchEventRequest> = s.lazySchema(() =>
    s.object<FetchEventRequest>({
      workspaceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
      sid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^EV[0-9a-fA-F]{32}$")),
    }),
  );

  export type ListEventRequest = {
    /**
     * The SID of the Workspace with the Events to read. Returns only the Events that pertain to the
     * specified Workspace.
     */
    workspaceSid: string;
    /**
     * Only include Events that occurred on or before this date, specified in GMT as an [ISO
     * 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time.
     */
    endDate?: Date;
    /** The type of Events to read. Returns only Events of the type specified. */
    eventType?: string;
    /**
     * The period of events to read in minutes. Returns only Events that occurred since this many
     * minutes in the past. The default is `15` minutes. Task Attributes for Events occuring more
     * 43,200 minutes ago will be redacted.
     */
    minutes?: number;
    /**
     * The SID of the Reservation with the Events to read. Returns only Events that pertain to the
     * specified Reservation.
     */
    reservationSid?: string;
    /**
     * Only include Events from on or after this date and time, specified in [ISO
     * 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Task Attributes for Events older than
     * 30 days will be redacted.
     */
    startDate?: Date;
    /**
     * The SID of the TaskQueue with the Events to read. Returns only the Events that pertain to the
     * specified TaskQueue.
     */
    taskQueueSid?: string;
    /**
     * The SID of the Task with the Events to read. Returns only the Events that pertain to the
     * specified Task.
     */
    taskSid?: string;
    /**
     * The SID of the Worker with the Events to read. Returns only the Events that pertain to the
     * specified Worker.
     */
    workerSid?: string;
    /**
     * The SID of the Workflow with the Events to read. Returns only the Events that pertain to the
     * specified Workflow.
     */
    workflowSid?: string;
    /**
     * The TaskChannel with the Events to read. Returns only the Events that pertain to the
     * specified TaskChannel.
     */
    taskChannel?: string;
    /** The SID of the Event resource to read. */
    sid?: string;
    /**
     * How many resources to return in each list page. The default is 50, and the maximum is 1000.
     */
    pageSize?: number;
    /** The page index. This value is simply for client state. */
    page?: number;
    /** The page token. This is provided by the API. */
    pageToken?: string;
  };

  export const listEventRequestSchema: Schema<ListEventRequest> = s.lazySchema(() =>
    s.object<ListEventRequest>({
      workspaceSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
      endDate: s.optional(s.dateTime()),
      eventType: s.optional(s.string()),
      minutes: s.optional(s.int()),
      reservationSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WR[0-9a-fA-F]{32}$")),
      ),
      startDate: s.optional(s.dateTime()),
      taskQueueSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WQ[0-9a-fA-F]{32}$")),
      ),
      taskSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WT[0-9a-fA-F]{32}$")),
      ),
      workerSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WK[0-9a-fA-F]{32}$")),
      ),
      workflowSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WW[0-9a-fA-F]{32}$")),
      ),
      taskChannel: s.optional(s.string()),
      sid: s.optional(s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^EV[0-9a-fA-F]{32}$"))),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      page: s.optional(s.int().check(s.gte(0))),
      pageToken: s.optional(s.string()),
    }),
  );
}

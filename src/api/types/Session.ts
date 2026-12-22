import * as core from '../../core';
import { SessionVisibility, sessionVisibility } from './SessionVisibility';
import { SessionOrgAccess, sessionOrgAccess } from './SessionOrgAccess';
import { SessionCapability, sessionCapability } from './SessionCapability';
import { SessionAutonomy, sessionAutonomy } from './SessionAutonomy';
import {
  SessionEvent,
  sessionEvent,
  sessionEventRequest,
  sessionEventResponse,
} from './SessionEvent';
import { SessionRun, sessionRun, sessionRunRequest, sessionRunResponse } from './SessionRun';
import {
  SessionPullRequest,
  sessionPullRequest,
  sessionPullRequestRequest,
  sessionPullRequestResponse,
} from './SessionPullRequest';
import {
  SessionMachineStatus,
  sessionMachineStatus,
  sessionMachineStatusRequest,
  sessionMachineStatusResponse,
} from './SessionMachineStatus';

export interface Session {
  id: string;
  organizationId: string;
  /** The first line of the first message. */
  title: string;
  /** Who sees the session: `org` is everyone in the organization; `private` and `groups` are its creator and whoever it is shared with (`GET /sessions/{id}/access`). */
  visibility: SessionVisibility;
  /** What the organization may do in an `org` session: `edit` (send, decide, stop) or only `view`. */
  orgAccess: SessionOrgAccess;
  /** Repositories, each `owner/repo`, the session’s runs may change. Null uses the organization’s own selection. */
  targetRepos: string[] | null;
  /** The capability tier the session’s runs start at, or `auto`. Null follows the organization’s preset. */
  capability: SessionCapability | null;
  /** `ask`: every change the agent proposes waits for a member’s approval. `auto`: changes are made at once. */
  autonomy: SessionAutonomy;
  /** The agent is answering right now. */
  working: boolean;
  /** The answer being written now, while `working`; null otherwise. Name it when you stop the agent, so that a newer answer someone else started is not stopped instead. */
  turnId: string | null;
  /** Changes waiting for a member’s approval. */
  pendingApprovals: number;
  createdByUserId: string;
  /** The starting member’s name, or their email address without one. */
  createdByName: string | null;
  createdAt: string;
  /** The last activity: lists are ordered by it, newest first. */
  updatedAt: string;
  /** Whether you may act in the session: send messages, decide approvals, stop it. */
  canEdit: boolean;
  /** The thread, oldest first. */
  events: SessionEvent[];
  /** Every run the session started or acted on, oldest first. */
  runs: SessionRun[];
  pullRequests: SessionPullRequest[];
  machine: SessionMachineStatus | null;
}

export namespace Session {
  export type Visibility = SessionVisibility;
  export const Visibility = SessionVisibility;
  export type OrgAccess = SessionOrgAccess;
  export const OrgAccess = SessionOrgAccess;
  export type Capability = SessionCapability;
  export const Capability = SessionCapability;
  export type Autonomy = SessionAutonomy;
  export const Autonomy = SessionAutonomy;
}

/**
 * Cast schema for the Session model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const session = core.cast.identity<Session>();

/**
 * Cast schema for mapping API responses to the Session application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'organizationId',
      'title',
      'visibility',
      'orgAccess',
      'targetRepos',
      'capability',
      'autonomy',
      'working',
      'turnId',
      'pendingApprovals',
      'createdByUserId',
      'createdByName',
      'createdAt',
      'updatedAt',
      'canEdit',
      'events',
      'runs',
      'pullRequests',
      'machine',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      organizationId: raw['organizationId'],
      title: raw['title'],
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
      targetRepos: raw['targetRepos'],
      capability: raw['capability'],
      autonomy: raw['autonomy'],
      working: raw['working'],
      turnId: raw['turnId'],
      pendingApprovals: raw['pendingApprovals'],
      createdByUserId: raw['createdByUserId'],
      createdByName: raw['createdByName'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
      canEdit: raw['canEdit'],
      events: Array.isArray(raw['events'])
        ? (raw['events'] as any[]).map((v: any) => (v == null ? v : sessionEventResponse.parse(v)))
        : (raw['events'] as any),
      runs: Array.isArray(raw['runs'])
        ? (raw['runs'] as any[]).map((v: any) => (v == null ? v : sessionRunResponse.parse(v)))
        : (raw['runs'] as any),
      pullRequests: Array.isArray(raw['pullRequests'])
        ? (raw['pullRequests'] as any[]).map((v: any) =>
            v == null ? v : sessionPullRequestResponse.parse(v),
          )
        : (raw['pullRequests'] as any),
      machine:
        raw['machine'] == null
          ? raw['machine']
          : sessionMachineStatusResponse.parse(raw['machine']),
    };
  },
  [
    'id',
    'organizationId',
    'title',
    'visibility',
    'orgAccess',
    'targetRepos',
    'capability',
    'autonomy',
    'working',
    'turnId',
    'pendingApprovals',
    'createdByUserId',
    'createdByName',
    'createdAt',
    'updatedAt',
    'canEdit',
    'events',
    'runs',
    'pullRequests',
    'machine',
  ],
);

/**
 * Cast schema for mapping the Session application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      organizationId: raw['organizationId'],
      title: raw['title'],
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
      targetRepos: raw['targetRepos'],
      capability: raw['capability'],
      autonomy: raw['autonomy'],
      working: raw['working'],
      turnId: raw['turnId'],
      pendingApprovals: raw['pendingApprovals'],
      createdByUserId: raw['createdByUserId'],
      createdByName: raw['createdByName'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
      canEdit: raw['canEdit'],
      events: Array.isArray(raw['events'])
        ? (raw['events'] as any[]).map((v: any) => (v == null ? v : sessionEventRequest.parse(v)))
        : (raw['events'] as any),
      runs: Array.isArray(raw['runs'])
        ? (raw['runs'] as any[]).map((v: any) => (v == null ? v : sessionRunRequest.parse(v)))
        : (raw['runs'] as any),
      pullRequests: Array.isArray(raw['pullRequests'])
        ? (raw['pullRequests'] as any[]).map((v: any) =>
            v == null ? v : sessionPullRequestRequest.parse(v),
          )
        : (raw['pullRequests'] as any),
      machine:
        raw['machine'] == null ? raw['machine'] : sessionMachineStatusRequest.parse(raw['machine']),
    };
  },
  [
    'id',
    'organizationId',
    'title',
    'visibility',
    'orgAccess',
    'targetRepos',
    'capability',
    'autonomy',
    'working',
    'turnId',
    'pendingApprovals',
    'createdByUserId',
    'createdByName',
    'createdAt',
    'updatedAt',
    'canEdit',
    'events',
    'runs',
    'pullRequests',
    'machine',
  ],
);

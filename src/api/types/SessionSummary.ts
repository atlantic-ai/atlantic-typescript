import * as core from '../../core';
import { SessionSummaryVisibility, sessionSummaryVisibility } from './SessionSummaryVisibility';
import { SessionSummaryOrgAccess, sessionSummaryOrgAccess } from './SessionSummaryOrgAccess';
import { SessionSummaryCapability, sessionSummaryCapability } from './SessionSummaryCapability';
import { SessionSummaryAutonomy, sessionSummaryAutonomy } from './SessionSummaryAutonomy';

export interface SessionSummary {
  id: string;
  organizationId: string;
  /** The first line of the first message. */
  title: string;
  /** Who sees the session: `org` is everyone in the organization; `private` and `groups` are its creator and whoever it is shared with (`GET /sessions/{id}/access`). */
  visibility: SessionSummaryVisibility;
  /** What the organization may do in an `org` session: `edit` (send, decide, stop) or only `view`. */
  orgAccess: SessionSummaryOrgAccess;
  /** Repositories, each `owner/repo`, the session’s runs may change. Null uses the organization’s own selection. */
  targetRepos: string[] | null;
  /** The capability tier the session’s runs start at, or `auto`. Null follows the organization’s preset. */
  capability: SessionSummaryCapability | null;
  /** `ask`: every change the agent proposes waits for a member’s approval. `auto`: changes are made at once. */
  autonomy: SessionSummaryAutonomy;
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
}

export namespace SessionSummary {
  export type Visibility = SessionSummaryVisibility;
  export const Visibility = SessionSummaryVisibility;
  export type OrgAccess = SessionSummaryOrgAccess;
  export const OrgAccess = SessionSummaryOrgAccess;
  export type Capability = SessionSummaryCapability;
  export const Capability = SessionSummaryCapability;
  export type Autonomy = SessionSummaryAutonomy;
  export const Autonomy = SessionSummaryAutonomy;
}

/**
 * Cast schema for the SessionSummary model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionSummary = core.cast.identity<SessionSummary>();

/**
 * Cast schema for mapping API responses to the SessionSummary application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionSummaryResponse = core.cast.object(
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
  ],
);

/**
 * Cast schema for mapping the SessionSummary application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionSummaryRequest = core.cast.object(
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
  ],
);

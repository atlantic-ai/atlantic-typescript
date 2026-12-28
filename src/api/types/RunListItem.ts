import * as core from '../../core';
import { RunListItemStatus, runListItemStatus } from './RunListItemStatus';
import { RunListItemPrOutcome, runListItemPrOutcome } from './RunListItemPrOutcome';
import { RunListItemQaVerdict, runListItemQaVerdict } from './RunListItemQaVerdict';
import { RunListItemVisibility, runListItemVisibility } from './RunListItemVisibility';
import { RunListItemOrgAccess, runListItemOrgAccess } from './RunListItemOrgAccess';
import {
  RunPullRequest,
  runPullRequest,
  runPullRequestRequest,
  runPullRequestResponse,
} from './RunPullRequest';

export interface RunListItem {
  /** Single target when unambiguous, otherwise empty. */
  targetRepos: string[];
  /** Repositories selected by routing, when available. */
  determinedRepos: string[] | null;
  id: string;
  title: string | null;
  problemSummary: string | null;
  summary: string | null;
  status: RunListItemStatus;
  stage: string;
  prOutcome: RunListItemPrOutcome | null;
  qaVerdict: RunListItemQaVerdict | null;
  /** Pull requests keyed by `owner/repo`. */
  prsByRepo: Record<string, RunPullRequest>;
  pullRequestNumber: number | null;
  createdAt: string;
  /** Who sees the run: `org` is everyone in the organization; `private` and `groups` are its creator and whoever it is shared with. */
  visibility: RunListItemVisibility;
  /** What the organization may do with an `org` run. */
  orgAccess: RunListItemOrgAccess;
}

export namespace RunListItem {
  export type Status = RunListItemStatus;
  export const Status = RunListItemStatus;
  export type PrOutcome = RunListItemPrOutcome;
  export const PrOutcome = RunListItemPrOutcome;
  export type QaVerdict = RunListItemQaVerdict;
  export const QaVerdict = RunListItemQaVerdict;
  export type Visibility = RunListItemVisibility;
  export const Visibility = RunListItemVisibility;
  export type OrgAccess = RunListItemOrgAccess;
  export const OrgAccess = RunListItemOrgAccess;
}

/**
 * Cast schema for the RunListItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runListItem = core.cast.identity<RunListItem>();

/**
 * Cast schema for mapping API responses to the RunListItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runListItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'targetRepos',
      'determinedRepos',
      'id',
      'title',
      'problemSummary',
      'summary',
      'status',
      'stage',
      'prOutcome',
      'qaVerdict',
      'prsByRepo',
      'pullRequestNumber',
      'createdAt',
      'visibility',
      'orgAccess',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      targetRepos: raw['targetRepos'],
      determinedRepos: raw['determinedRepos'],
      id: raw['id'],
      title: raw['title'],
      problemSummary: raw['problemSummary'],
      summary: raw['summary'],
      status: raw['status'],
      stage: raw['stage'],
      prOutcome: raw['prOutcome'],
      qaVerdict: raw['qaVerdict'],
      prsByRepo:
        raw['prsByRepo'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['prsByRepo'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : runPullRequestResponse.parse(v),
              ]),
            )
          : (raw['prsByRepo'] as any),
      pullRequestNumber: raw['pullRequestNumber'],
      createdAt: raw['createdAt'],
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
    };
  },
  [
    'targetRepos',
    'determinedRepos',
    'id',
    'title',
    'problemSummary',
    'summary',
    'status',
    'stage',
    'prOutcome',
    'qaVerdict',
    'prsByRepo',
    'pullRequestNumber',
    'createdAt',
    'visibility',
    'orgAccess',
  ],
);

/**
 * Cast schema for mapping the RunListItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runListItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      targetRepos: raw['targetRepos'],
      determinedRepos: raw['determinedRepos'],
      id: raw['id'],
      title: raw['title'],
      problemSummary: raw['problemSummary'],
      summary: raw['summary'],
      status: raw['status'],
      stage: raw['stage'],
      prOutcome: raw['prOutcome'],
      qaVerdict: raw['qaVerdict'],
      prsByRepo:
        raw['prsByRepo'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['prsByRepo'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : runPullRequestRequest.parse(v),
              ]),
            )
          : (raw['prsByRepo'] as any),
      pullRequestNumber: raw['pullRequestNumber'],
      createdAt: raw['createdAt'],
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
    };
  },
  [
    'targetRepos',
    'determinedRepos',
    'id',
    'title',
    'problemSummary',
    'summary',
    'status',
    'stage',
    'prOutcome',
    'qaVerdict',
    'prsByRepo',
    'pullRequestNumber',
    'createdAt',
    'visibility',
    'orgAccess',
  ],
);

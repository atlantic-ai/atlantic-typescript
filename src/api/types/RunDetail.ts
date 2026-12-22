import * as core from '../../core';
import { RunDetailStatus, runDetailStatus } from './RunDetailStatus';
import { RunDetailCapability, runDetailCapability } from './RunDetailCapability';
import { RunTrigger, runTrigger, runTriggerRequest, runTriggerResponse } from './RunTrigger';
import { RunDetailPrOutcome, runDetailPrOutcome } from './RunDetailPrOutcome';
import { RunDetailPreviewStatus, runDetailPreviewStatus } from './RunDetailPreviewStatus';
import { RunDetailQaVerdict, runDetailQaVerdict } from './RunDetailQaVerdict';
import {
  RunDetailQaCoverageVerdict,
  runDetailQaCoverageVerdict,
} from './RunDetailQaCoverageVerdict';
import { RunDetailMobileQaVerdict, runDetailMobileQaVerdict } from './RunDetailMobileQaVerdict';
import { RunDetailVisibility, runDetailVisibility } from './RunDetailVisibility';
import { RunDetailOrgAccess, runDetailOrgAccess } from './RunDetailOrgAccess';
import { RunRemedy, runRemedy, runRemedyRequest, runRemedyResponse } from './RunRemedy';
import {
  RunPushedBranch,
  runPushedBranch,
  runPushedBranchRequest,
  runPushedBranchResponse,
} from './RunPushedBranch';
import {
  RunPullRequest,
  runPullRequest,
  runPullRequestRequest,
  runPullRequestResponse,
} from './RunPullRequest';

export interface RunDetail {
  id: string;
  organizationId: string;
  /** `queued` and `running` are in progress; every other status is final. `succeeded`: the change passed its tests and its checks. `partial`: the run finished, but its change is not fully proven (a test failed or could not run, or a check was not clean). `duplicate`: another run was already working on the same problem. `nothing_to_do`: the run found no real problem to fix. `proposed`, `rejected` and `expired` appear only on old runs. */
  status: RunDetailStatus;
  /** What the run is doing now, such as `patch`, `preview` or `qa`. Informational: new stages may appear. */
  stage: string;
  /** The run's short name. Null until the run has one. */
  title: string | null;
  /** The problem the run is fixing, in two sentences. */
  problemSummary: string | null;
  /** The run's full account of the problem and its fix. */
  summary: string | null;
  /** The repositories (`owner/repo`) the run may change. */
  targetRepos: string[];
  /** The repositories the run decided the fix belongs in. Null until it has decided. */
  determinedRepos: string[] | null;
  /** The capability tier the run was started with. */
  capability: RunDetailCapability | null;
  trigger: RunTrigger | null;
  /** The issue identifier the run answers, such as `ENG-123`. */
  issueKey: string | null;
  /** The session that started the run, if one did. */
  sessionId: string | null;
  /** One pull request for each repository the run changed, keyed by `owner/repo`. */
  prsByRepo: Record<string, RunPullRequest>;
  /** The run's first pull request. */
  pullRequestUrl: string | null;
  pullRequestNumber: number | null;
  /** How the pull requests ended once all of them have. Null while any is open. */
  prOutcome: RunDetailPrOutcome | null;
  /** The address of the running preview of the change. */
  previewUrl: string | null;
  /** `stopped` and `reclaimed` previews can be started again; `torn_down` and `expired` ones are gone. */
  previewStatus: RunDetailPreviewStatus | null;
  /** What the browser test of the preview found. Null when it never ran. */
  qaVerdict: RunDetailQaVerdict | null;
  /** The browser test's verdict in one sentence. */
  qaSummary: string | null;
  /** The review the verdict was posted as, on the pull request. */
  qaReviewUrl: string | null;
  /** Whether every required test scenario passed on the final commit. See `GET /runs/{id}/qa-coverage`. */
  qaCoverageVerdict: RunDetailQaCoverageVerdict | null;
  qaCoverageSummary: string | null;
  /** Required test scenarios. */
  qaCoverageRequired: number;
  /** Required test scenarios that passed. */
  qaCoveragePassed: number;
  /** What the mobile app test found. Null when the repository is not a mobile app. */
  mobileQaVerdict: RunDetailMobileQaVerdict | null;
  mobileQaSummary: string | null;
  /** Tokens the run has used so far. */
  tokensUsed: number;
  /** Why the run ended without finishing, when it did. */
  error: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  /** Who sees the run: `org` is everyone in the organization; `private` and `groups` are its creator and whoever it is shared with (`GET /runs/{id}/access`). */
  visibility: RunDetailVisibility;
  /** What the organization may do with an `org` run. */
  orgAccess: RunDetailOrgAccess;
  createdAt: string;
  updatedAt: string;
  /** Opaque identifier of the latest worker recovery. Null until the first recovery. Scheduled retries leave it unchanged. */
  workerRecoveryId: string | null;
  remedy: RunRemedy | null;
  /** What the run was charged, in US dollars. Null when it was not charged: runs that open no pull request are not. */
  costUsd: number | null;
  /** Whether the run was charged. */
  charged: boolean;
  /** The run this one repeats, when it is a rerun. */
  rerunOf: string | null;
  /** Branches the run pushed, so the work of a run that failed is still reachable. */
  pushedBranches: RunPushedBranch[];
  /** Whether you may act on the run: rerun, cancel, ask for fixes, boot or share its preview. */
  canEdit: boolean;
}

export namespace RunDetail {
  export type Status = RunDetailStatus;
  export const Status = RunDetailStatus;
  export type Capability = RunDetailCapability;
  export const Capability = RunDetailCapability;
  export type PrOutcome = RunDetailPrOutcome;
  export const PrOutcome = RunDetailPrOutcome;
  export type PreviewStatus = RunDetailPreviewStatus;
  export const PreviewStatus = RunDetailPreviewStatus;
  export type QaVerdict = RunDetailQaVerdict;
  export const QaVerdict = RunDetailQaVerdict;
  export type QaCoverageVerdict = RunDetailQaCoverageVerdict;
  export const QaCoverageVerdict = RunDetailQaCoverageVerdict;
  export type MobileQaVerdict = RunDetailMobileQaVerdict;
  export const MobileQaVerdict = RunDetailMobileQaVerdict;
  export type Visibility = RunDetailVisibility;
  export const Visibility = RunDetailVisibility;
  export type OrgAccess = RunDetailOrgAccess;
  export const OrgAccess = RunDetailOrgAccess;
}

/**
 * Cast schema for the RunDetail model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runDetail = core.cast.identity<RunDetail>();

/**
 * Cast schema for mapping API responses to the RunDetail application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runDetailResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'organizationId',
      'status',
      'stage',
      'title',
      'problemSummary',
      'summary',
      'targetRepos',
      'determinedRepos',
      'capability',
      'trigger',
      'issueKey',
      'sessionId',
      'prsByRepo',
      'pullRequestUrl',
      'pullRequestNumber',
      'prOutcome',
      'previewUrl',
      'previewStatus',
      'qaVerdict',
      'qaSummary',
      'qaReviewUrl',
      'qaCoverageVerdict',
      'qaCoverageSummary',
      'qaCoverageRequired',
      'qaCoveragePassed',
      'mobileQaVerdict',
      'mobileQaSummary',
      'tokensUsed',
      'error',
      'startedAt',
      'finishedAt',
      'visibility',
      'orgAccess',
      'createdAt',
      'updatedAt',
      'workerRecoveryId',
      'remedy',
      'costUsd',
      'charged',
      'rerunOf',
      'pushedBranches',
      'canEdit',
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
      status: raw['status'],
      stage: raw['stage'],
      title: raw['title'],
      problemSummary: raw['problemSummary'],
      summary: raw['summary'],
      targetRepos: raw['targetRepos'],
      determinedRepos: raw['determinedRepos'],
      capability: raw['capability'],
      trigger: raw['trigger'] == null ? raw['trigger'] : runTriggerResponse.parse(raw['trigger']),
      issueKey: raw['issueKey'],
      sessionId: raw['sessionId'],
      prsByRepo:
        raw['prsByRepo'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['prsByRepo'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : runPullRequestResponse.parse(v),
              ]),
            )
          : (raw['prsByRepo'] as any),
      pullRequestUrl: raw['pullRequestUrl'],
      pullRequestNumber: raw['pullRequestNumber'],
      prOutcome: raw['prOutcome'],
      previewUrl: raw['previewUrl'],
      previewStatus: raw['previewStatus'],
      qaVerdict: raw['qaVerdict'],
      qaSummary: raw['qaSummary'],
      qaReviewUrl: raw['qaReviewUrl'],
      qaCoverageVerdict: raw['qaCoverageVerdict'],
      qaCoverageSummary: raw['qaCoverageSummary'],
      qaCoverageRequired: raw['qaCoverageRequired'],
      qaCoveragePassed: raw['qaCoveragePassed'],
      mobileQaVerdict: raw['mobileQaVerdict'],
      mobileQaSummary: raw['mobileQaSummary'],
      tokensUsed: raw['tokensUsed'],
      error: raw['error'],
      startedAt: raw['startedAt'],
      finishedAt: raw['finishedAt'],
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
      workerRecoveryId: raw['workerRecoveryId'],
      remedy: raw['remedy'] == null ? raw['remedy'] : runRemedyResponse.parse(raw['remedy']),
      costUsd: raw['costUsd'],
      charged: raw['charged'],
      rerunOf: raw['rerunOf'],
      pushedBranches: Array.isArray(raw['pushedBranches'])
        ? (raw['pushedBranches'] as any[]).map((v: any) =>
            v == null ? v : runPushedBranchResponse.parse(v),
          )
        : (raw['pushedBranches'] as any),
      canEdit: raw['canEdit'],
    };
  },
  [
    'id',
    'organizationId',
    'status',
    'stage',
    'title',
    'problemSummary',
    'summary',
    'targetRepos',
    'determinedRepos',
    'capability',
    'trigger',
    'issueKey',
    'sessionId',
    'prsByRepo',
    'pullRequestUrl',
    'pullRequestNumber',
    'prOutcome',
    'previewUrl',
    'previewStatus',
    'qaVerdict',
    'qaSummary',
    'qaReviewUrl',
    'qaCoverageVerdict',
    'qaCoverageSummary',
    'qaCoverageRequired',
    'qaCoveragePassed',
    'mobileQaVerdict',
    'mobileQaSummary',
    'tokensUsed',
    'error',
    'startedAt',
    'finishedAt',
    'visibility',
    'orgAccess',
    'createdAt',
    'updatedAt',
    'workerRecoveryId',
    'remedy',
    'costUsd',
    'charged',
    'rerunOf',
    'pushedBranches',
    'canEdit',
  ],
);

/**
 * Cast schema for mapping the RunDetail application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runDetailRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      organizationId: raw['organizationId'],
      status: raw['status'],
      stage: raw['stage'],
      title: raw['title'],
      problemSummary: raw['problemSummary'],
      summary: raw['summary'],
      targetRepos: raw['targetRepos'],
      determinedRepos: raw['determinedRepos'],
      capability: raw['capability'],
      trigger: raw['trigger'] == null ? raw['trigger'] : runTriggerRequest.parse(raw['trigger']),
      issueKey: raw['issueKey'],
      sessionId: raw['sessionId'],
      prsByRepo:
        raw['prsByRepo'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['prsByRepo'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : runPullRequestRequest.parse(v),
              ]),
            )
          : (raw['prsByRepo'] as any),
      pullRequestUrl: raw['pullRequestUrl'],
      pullRequestNumber: raw['pullRequestNumber'],
      prOutcome: raw['prOutcome'],
      previewUrl: raw['previewUrl'],
      previewStatus: raw['previewStatus'],
      qaVerdict: raw['qaVerdict'],
      qaSummary: raw['qaSummary'],
      qaReviewUrl: raw['qaReviewUrl'],
      qaCoverageVerdict: raw['qaCoverageVerdict'],
      qaCoverageSummary: raw['qaCoverageSummary'],
      qaCoverageRequired: raw['qaCoverageRequired'],
      qaCoveragePassed: raw['qaCoveragePassed'],
      mobileQaVerdict: raw['mobileQaVerdict'],
      mobileQaSummary: raw['mobileQaSummary'],
      tokensUsed: raw['tokensUsed'],
      error: raw['error'],
      startedAt: raw['startedAt'],
      finishedAt: raw['finishedAt'],
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
      workerRecoveryId: raw['workerRecoveryId'],
      remedy: raw['remedy'] == null ? raw['remedy'] : runRemedyRequest.parse(raw['remedy']),
      costUsd: raw['costUsd'],
      charged: raw['charged'],
      rerunOf: raw['rerunOf'],
      pushedBranches: Array.isArray(raw['pushedBranches'])
        ? (raw['pushedBranches'] as any[]).map((v: any) =>
            v == null ? v : runPushedBranchRequest.parse(v),
          )
        : (raw['pushedBranches'] as any),
      canEdit: raw['canEdit'],
    };
  },
  [
    'id',
    'organizationId',
    'status',
    'stage',
    'title',
    'problemSummary',
    'summary',
    'targetRepos',
    'determinedRepos',
    'capability',
    'trigger',
    'issueKey',
    'sessionId',
    'prsByRepo',
    'pullRequestUrl',
    'pullRequestNumber',
    'prOutcome',
    'previewUrl',
    'previewStatus',
    'qaVerdict',
    'qaSummary',
    'qaReviewUrl',
    'qaCoverageVerdict',
    'qaCoverageSummary',
    'qaCoverageRequired',
    'qaCoveragePassed',
    'mobileQaVerdict',
    'mobileQaSummary',
    'tokensUsed',
    'error',
    'startedAt',
    'finishedAt',
    'visibility',
    'orgAccess',
    'createdAt',
    'updatedAt',
    'workerRecoveryId',
    'remedy',
    'costUsd',
    'charged',
    'rerunOf',
    'pushedBranches',
    'canEdit',
  ],
);

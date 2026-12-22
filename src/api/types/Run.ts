import * as core from '../../core';
import { RunStatus, runStatus } from './RunStatus';
import { RunCapability, runCapability } from './RunCapability';
import { RunTrigger, runTrigger, runTriggerRequest, runTriggerResponse } from './RunTrigger';
import { RunPrOutcome, runPrOutcome } from './RunPrOutcome';
import { RunPreviewStatus, runPreviewStatus } from './RunPreviewStatus';
import { RunQaVerdict, runQaVerdict } from './RunQaVerdict';
import { QaCoverageVerdict, qaCoverageVerdict } from './QaCoverageVerdict';
import { RunMobileQaVerdict, runMobileQaVerdict } from './RunMobileQaVerdict';
import { RunVisibility, runVisibility } from './RunVisibility';
import { RunOrgAccess, runOrgAccess } from './RunOrgAccess';
import {
  RunPullRequest,
  runPullRequest,
  runPullRequestRequest,
  runPullRequestResponse,
} from './RunPullRequest';

export interface Run {
  id: string;
  organizationId: string;
  /** `queued` and `running` are in progress; every other status is final. `succeeded`: the change passed its tests and its checks. `partial`: the run finished, but its change is not fully proven (a test failed or could not run, or a check was not clean). `duplicate`: another run was already working on the same problem. `nothing_to_do`: the run found no real problem to fix. `proposed`, `rejected` and `expired` appear only on old runs. */
  status: RunStatus;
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
  capability: RunCapability | null;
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
  prOutcome: RunPrOutcome | null;
  /** The address of the running preview of the change. */
  previewUrl: string | null;
  /** `stopped` and `reclaimed` previews can be started again; `torn_down` and `expired` ones are gone. */
  previewStatus: RunPreviewStatus | null;
  /** What the browser test of the preview found. Null when it never ran. */
  qaVerdict: RunQaVerdict | null;
  /** The browser test's verdict in one sentence. */
  qaSummary: string | null;
  /** The review the verdict was posted as, on the pull request. */
  qaReviewUrl: string | null;
  /** Whether every required test scenario passed on the final commit. See `GET /runs/{id}/qa-coverage`. */
  qaCoverageVerdict: QaCoverageVerdict | null;
  qaCoverageSummary: string | null;
  /** Required test scenarios. */
  qaCoverageRequired: number;
  /** Required test scenarios that passed. */
  qaCoveragePassed: number;
  /** What the mobile app test found. Null when the repository is not a mobile app. */
  mobileQaVerdict: RunMobileQaVerdict | null;
  mobileQaSummary: string | null;
  /** Tokens the run has used so far. */
  tokensUsed: number;
  /** Why the run ended without finishing, when it did. */
  error: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  /** Who sees the run: `org` is everyone in the organization; `private` and `groups` are its creator and whoever it is shared with (`GET /runs/{id}/access`). */
  visibility: RunVisibility;
  /** What the organization may do with an `org` run. */
  orgAccess: RunOrgAccess;
  createdAt: string;
  updatedAt: string;
}

export namespace Run {
  export type Status = RunStatus;
  export const Status = RunStatus;
  export type Capability = RunCapability;
  export const Capability = RunCapability;
  export type PrOutcome = RunPrOutcome;
  export const PrOutcome = RunPrOutcome;
  export type PreviewStatus = RunPreviewStatus;
  export const PreviewStatus = RunPreviewStatus;
  export type QaVerdict = RunQaVerdict;
  export const QaVerdict = RunQaVerdict;
  export type MobileQaVerdict = RunMobileQaVerdict;
  export const MobileQaVerdict = RunMobileQaVerdict;
  export type Visibility = RunVisibility;
  export const Visibility = RunVisibility;
  export type OrgAccess = RunOrgAccess;
  export const OrgAccess = RunOrgAccess;
}

/**
 * Cast schema for the Run model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const run = core.cast.identity<Run>();

/**
 * Cast schema for mapping API responses to the Run application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runResponse = core.cast.object(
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
  ],
);

/**
 * Cast schema for mapping the Run application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runRequest = core.cast.object(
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
  ],
);

import * as core from '../../core';
import { RunQaScenarioSuite, runQaScenarioSuite } from './RunQaScenarioSuite';
import { RunQaScenarioStatus, runQaScenarioStatus } from './RunQaScenarioStatus';
import { RunQaScenarioErrorClass, runQaScenarioErrorClass } from './RunQaScenarioErrorClass';
import {
  RunQaEvidence,
  runQaEvidence,
  runQaEvidenceRequest,
  runQaEvidenceResponse,
} from './RunQaEvidence';

export interface RunQaScenario {
  id: string;
  /** The scenario's stable key within the run. */
  key: string;
  /** What kind of test it is. */
  suite: RunQaScenarioSuite;
  repository: string;
  /** Whether the scenario has to pass for the run to pass. */
  required: boolean;
  title: string;
  preconditions: string[];
  actions: string[];
  assertions: string[];
  /** The commit the scenario was tested on. */
  authoredSha: string;
  status: RunQaScenarioStatus;
  /** For a scenario that did not pass: whether the product, the test setup or the configuration was at fault. */
  errorClass: RunQaScenarioErrorClass | null;
  summary: string | null;
  evidence: RunQaEvidence[];
  /** Which attempt this result is from, from 1. */
  attempt: number;
  startedAt: string | null;
  finishedAt: string | null;
}

export namespace RunQaScenario {
  export type Suite = RunQaScenarioSuite;
  export const Suite = RunQaScenarioSuite;
  export type Status = RunQaScenarioStatus;
  export const Status = RunQaScenarioStatus;
  export type ErrorClass = RunQaScenarioErrorClass;
  export const ErrorClass = RunQaScenarioErrorClass;
}

/**
 * Cast schema for the RunQaScenario model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runQaScenario = core.cast.identity<RunQaScenario>();

/**
 * Cast schema for mapping API responses to the RunQaScenario application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runQaScenarioResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'key',
      'suite',
      'repository',
      'required',
      'title',
      'preconditions',
      'actions',
      'assertions',
      'authoredSha',
      'status',
      'errorClass',
      'summary',
      'evidence',
      'attempt',
      'startedAt',
      'finishedAt',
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
      key: raw['key'],
      suite: raw['suite'],
      repository: raw['repository'],
      required: raw['required'],
      title: raw['title'],
      preconditions: raw['preconditions'],
      actions: raw['actions'],
      assertions: raw['assertions'],
      authoredSha: raw['authoredSha'],
      status: raw['status'],
      errorClass: raw['errorClass'],
      summary: raw['summary'],
      evidence: Array.isArray(raw['evidence'])
        ? (raw['evidence'] as any[]).map((v: any) =>
            v == null ? v : runQaEvidenceResponse.parse(v),
          )
        : (raw['evidence'] as any),
      attempt: raw['attempt'],
      startedAt: raw['startedAt'],
      finishedAt: raw['finishedAt'],
    };
  },
  [
    'id',
    'key',
    'suite',
    'repository',
    'required',
    'title',
    'preconditions',
    'actions',
    'assertions',
    'authoredSha',
    'status',
    'errorClass',
    'summary',
    'evidence',
    'attempt',
    'startedAt',
    'finishedAt',
  ],
);

/**
 * Cast schema for mapping the RunQaScenario application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runQaScenarioRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      key: raw['key'],
      suite: raw['suite'],
      repository: raw['repository'],
      required: raw['required'],
      title: raw['title'],
      preconditions: raw['preconditions'],
      actions: raw['actions'],
      assertions: raw['assertions'],
      authoredSha: raw['authoredSha'],
      status: raw['status'],
      errorClass: raw['errorClass'],
      summary: raw['summary'],
      evidence: Array.isArray(raw['evidence'])
        ? (raw['evidence'] as any[]).map((v: any) =>
            v == null ? v : runQaEvidenceRequest.parse(v),
          )
        : (raw['evidence'] as any),
      attempt: raw['attempt'],
      startedAt: raw['startedAt'],
      finishedAt: raw['finishedAt'],
    };
  },
  [
    'id',
    'key',
    'suite',
    'repository',
    'required',
    'title',
    'preconditions',
    'actions',
    'assertions',
    'authoredSha',
    'status',
    'errorClass',
    'summary',
    'evidence',
    'attempt',
    'startedAt',
    'finishedAt',
  ],
);

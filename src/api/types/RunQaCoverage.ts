import * as core from '../../core';
import { Verdict, verdict } from './Verdict';
import {
  RunQaScenario,
  runQaScenario,
  runQaScenarioRequest,
  runQaScenarioResponse,
} from './RunQaScenario';

export interface RunQaCoverage {
  runId: string;
  /** The commits the scenarios were tested on. */
  authoredShas: string[];
  /** `pass` once every required scenario passed; `not_ready` while any is still to run. */
  verdict: Verdict;
  summary: string;
  /** Required scenarios. */
  required: number;
  /** Required scenarios that passed. */
  passed: number;
  finishedAt: string | null;
  scenarios: RunQaScenario[];
}

/**
 * Cast schema for the RunQaCoverage model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runQaCoverage = core.cast.identity<RunQaCoverage>();

/**
 * Cast schema for mapping API responses to the RunQaCoverage application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runQaCoverageResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'runId',
      'authoredShas',
      'verdict',
      'summary',
      'required',
      'passed',
      'finishedAt',
      'scenarios',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      runId: raw['runId'],
      authoredShas: raw['authoredShas'],
      verdict: raw['verdict'],
      summary: raw['summary'],
      required: raw['required'],
      passed: raw['passed'],
      finishedAt: raw['finishedAt'],
      scenarios: Array.isArray(raw['scenarios'])
        ? (raw['scenarios'] as any[]).map((v: any) =>
            v == null ? v : runQaScenarioResponse.parse(v),
          )
        : (raw['scenarios'] as any),
    };
  },
  ['runId', 'authoredShas', 'verdict', 'summary', 'required', 'passed', 'finishedAt', 'scenarios'],
);

/**
 * Cast schema for mapping the RunQaCoverage application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runQaCoverageRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      runId: raw['runId'],
      authoredShas: raw['authoredShas'],
      verdict: raw['verdict'],
      summary: raw['summary'],
      required: raw['required'],
      passed: raw['passed'],
      finishedAt: raw['finishedAt'],
      scenarios: Array.isArray(raw['scenarios'])
        ? (raw['scenarios'] as any[]).map((v: any) =>
            v == null ? v : runQaScenarioRequest.parse(v),
          )
        : (raw['scenarios'] as any),
    };
  },
  ['runId', 'authoredShas', 'verdict', 'summary', 'required', 'passed', 'finishedAt', 'scenarios'],
);

import * as core from '../../../../core';
import { StartRunDtoCapability, startRunDtoCapability } from './StartRunDtoCapability';
import {
  StartRunTaskDto,
  startRunTaskDto,
  startRunTaskDtoRequest,
  startRunTaskDtoResponse,
} from '../../../types/StartRunTaskDto';

export interface StartRunDto {
  /** The organization the run belongs to. */
  organizationId: string;
  /** A UUID v4 you generate for this start. A start with a `task` is safe to retry with the same `streamId`: it returns the run the first request started. */
  streamId: string;
  /** Repositories (`owner/repo`) the run may change. It opens one pull request in each repository it actually changes. Defaults to the repositories selected in the organization's settings. */
  targetRepos?: string[];
  /** Deprecated: use `targetRepos`. Ignored when `targetRepos` is present. */
  targetRepo?: string;
  /** How much effort the run spends on each step: `low`, `medium`, `high` or `max`, or `auto` to size it from the problem. Defaults to the organization's setting (`medium` when none is set). */
  capability?: StartRunDtoCapability;
  task?: StartRunTaskDto;
}

export namespace StartRunDto {
  export type Capability = StartRunDtoCapability;
  export const Capability = StartRunDtoCapability;
}

/**
 * Cast schema for the StartRunDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const startRunDto = core.cast.identity<StartRunDto>();

/**
 * Cast schema for mapping API responses to the StartRunDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const startRunDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'organizationId',
      'streamId',
      'targetRepos',
      'targetRepo',
      'capability',
      'task',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      organizationId: raw['organizationId'],
      streamId: raw['streamId'],
      targetRepos: raw['targetRepos'],
      targetRepo: raw['targetRepo'],
      capability: raw['capability'],
      task: raw['task'] == null ? raw['task'] : startRunTaskDtoResponse.parse(raw['task']),
    };
  },
  ['organizationId', 'streamId'],
);

/**
 * Cast schema for mapping the StartRunDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const startRunDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      organizationId: raw['organizationId'],
      streamId: raw['streamId'],
      targetRepos: raw['targetRepos'],
      targetRepo: raw['targetRepo'],
      capability: raw['capability'],
      task: raw['task'] == null ? raw['task'] : startRunTaskDtoRequest.parse(raw['task']),
    };
  },
  ['organizationId', 'streamId'],
);

import * as core from '../../../../core';
import {
  UpdateFactorySessionDtoCapability,
  updateFactorySessionDtoCapability,
} from './UpdateFactorySessionDtoCapability';
import {
  UpdateFactorySessionDtoAutonomy,
  updateFactorySessionDtoAutonomy,
} from './UpdateFactorySessionDtoAutonomy';
import { UpdateFactorySessionDto } from '../client/requests/UpdateFactorySessionDto';

export type { UpdateFactorySessionDto };

/**
 * Cast schema for the UpdateFactorySessionDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updateFactorySessionDto = core.cast.identity<UpdateFactorySessionDto>();

/**
 * Cast schema for mapping API responses to the UpdateFactorySessionDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updateFactorySessionDtoResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'targetRepos',
    'capability',
    'autonomy',
    'addRepos',
    'removeRepos',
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
    capability: raw['capability'],
    autonomy: raw['autonomy'],
    addRepos: raw['addRepos'],
    removeRepos: raw['removeRepos'],
  };
}, []);

/**
 * Cast schema for mapping the UpdateFactorySessionDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updateFactorySessionDtoRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    targetRepos: raw['targetRepos'],
    capability: raw['capability'],
    autonomy: raw['autonomy'],
    addRepos: raw['addRepos'],
    removeRepos: raw['removeRepos'],
  };
}, []);

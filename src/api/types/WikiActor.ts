import * as core from '../../core';
import { WikiActorType, wikiActorType } from './WikiActorType';

export interface WikiActor {
  /** `member`: a person in the organization. `source`: the GitHub or Linear activity it came from. `system`: Atlantic. */
  type: WikiActorType;
  displayName: string | null;
}

export namespace WikiActor {
  export type Type = WikiActorType;
  export const Type = WikiActorType;
}

/**
 * Cast schema for the WikiActor model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiActor = core.cast.identity<WikiActor>();

/**
 * Cast schema for mapping API responses to the WikiActor application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiActorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'displayName']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, type: raw['type'], displayName: raw['displayName'] };
  },
  ['type', 'displayName'],
);

/**
 * Cast schema for mapping the WikiActor application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiActorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], displayName: raw['displayName'] };
  },
  ['type', 'displayName'],
);

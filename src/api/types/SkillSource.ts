import * as core from '../../core';
import { SkillSourceKind, skillSourceKind } from './SkillSourceKind';

export interface SkillSource {
  name: string;
  /** A public HTTPS address of the source. */
  url: string;
  license?: string;
  kind?: SkillSourceKind;
  /** The revision of the source the skill was written from. */
  revision?: string;
}

export namespace SkillSource {
  export type Kind = SkillSourceKind;
  export const Kind = SkillSourceKind;
}

/**
 * Cast schema for the SkillSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const skillSource = core.cast.identity<SkillSource>();

/**
 * Cast schema for mapping API responses to the SkillSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const skillSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'url', 'license', 'kind', 'revision']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      name: raw['name'],
      url: raw['url'],
      license: raw['license'],
      kind: raw['kind'],
      revision: raw['revision'],
    };
  },
  ['name', 'url'],
);

/**
 * Cast schema for mapping the SkillSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const skillSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      url: raw['url'],
      license: raw['license'],
      kind: raw['kind'],
      revision: raw['revision'],
    };
  },
  ['name', 'url'],
);

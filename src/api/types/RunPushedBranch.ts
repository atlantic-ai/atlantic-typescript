import * as core from '../../core';

export interface RunPushedBranch {
  repo: string;
  branch: string;
  headSha: string | null;
  /** The comparison with the base branch. */
  url: string;
  /** True once the branch was deleted; `url` then no longer resolves. */
  removed: boolean;
}

/**
 * Cast schema for the RunPushedBranch model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runPushedBranch = core.cast.identity<RunPushedBranch>();

/**
 * Cast schema for mapping API responses to the RunPushedBranch application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runPushedBranchResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['repo', 'branch', 'headSha', 'url', 'removed']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      repo: raw['repo'],
      branch: raw['branch'],
      headSha: raw['headSha'],
      url: raw['url'],
      removed: raw['removed'],
    };
  },
  ['repo', 'branch', 'headSha', 'url', 'removed'],
);

/**
 * Cast schema for mapping the RunPushedBranch application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runPushedBranchRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      repo: raw['repo'],
      branch: raw['branch'],
      headSha: raw['headSha'],
      url: raw['url'],
      removed: raw['removed'],
    };
  },
  ['repo', 'branch', 'headSha', 'url', 'removed'],
);

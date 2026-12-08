import * as core from '../../core';

export interface RepositoryProfile {
  description: string | null;
  language: string | null;
  private: boolean;
  fork: boolean;
  archived: boolean;
  defaultBranch: string | null;
  htmlUrl: string | null;
  homepage: string | null;
  stars: number | null;
  forks: number | null;
  openIssues: number | null;
  topics: string[];
  license: string | null;
  sizeKb: number | null;
  pushedAt: string | null;
  updatedAt: string | null;
}

/**
 * Cast schema for the RepositoryProfile model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryProfile = core.cast.identity<RepositoryProfile>();

/**
 * Cast schema for mapping API responses to the RepositoryProfile application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryProfileResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'description',
      'language',
      'private',
      'fork',
      'archived',
      'defaultBranch',
      'htmlUrl',
      'homepage',
      'stars',
      'forks',
      'openIssues',
      'topics',
      'license',
      'sizeKb',
      'pushedAt',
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
      description: raw['description'],
      language: raw['language'],
      private: raw['private'],
      fork: raw['fork'],
      archived: raw['archived'],
      defaultBranch: raw['defaultBranch'],
      htmlUrl: raw['htmlUrl'],
      homepage: raw['homepage'],
      stars: raw['stars'],
      forks: raw['forks'],
      openIssues: raw['openIssues'],
      topics: raw['topics'],
      license: raw['license'],
      sizeKb: raw['sizeKb'],
      pushedAt: raw['pushedAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'description',
    'language',
    'private',
    'fork',
    'archived',
    'defaultBranch',
    'htmlUrl',
    'homepage',
    'stars',
    'forks',
    'openIssues',
    'topics',
    'license',
    'sizeKb',
    'pushedAt',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the RepositoryProfile application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryProfileRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      description: raw['description'],
      language: raw['language'],
      private: raw['private'],
      fork: raw['fork'],
      archived: raw['archived'],
      defaultBranch: raw['defaultBranch'],
      htmlUrl: raw['htmlUrl'],
      homepage: raw['homepage'],
      stars: raw['stars'],
      forks: raw['forks'],
      openIssues: raw['openIssues'],
      topics: raw['topics'],
      license: raw['license'],
      sizeKb: raw['sizeKb'],
      pushedAt: raw['pushedAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'description',
    'language',
    'private',
    'fork',
    'archived',
    'defaultBranch',
    'htmlUrl',
    'homepage',
    'stars',
    'forks',
    'openIssues',
    'topics',
    'license',
    'sizeKb',
    'pushedAt',
    'updatedAt',
  ],
);

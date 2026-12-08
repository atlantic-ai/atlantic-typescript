import * as core from '../../core';
import {
  GithubAccount,
  githubAccount,
  githubAccountRequest,
  githubAccountResponse,
} from './GithubAccount';
import {
  GithubInstallation,
  githubInstallation,
  githubInstallationRequest,
  githubInstallationResponse,
} from './GithubInstallation';

export interface RepositoryAccess {
  /** Whether a GitHub installation is connected. */
  connected: boolean;
  /** Every repository the organization’s installations grant, as `owner/repo`. */
  repos: string[];
  /** True when GitHub granted more repositories than could be listed. */
  truncated: boolean;
  /** True when GitHub could not be reached and `repos` is the organization’s last saved selection. */
  stale?: boolean;
  account?: GithubAccount | null;
  /** The first installation’s settings page on GitHub. */
  manageUrl?: string | null;
  /** Every installation connected to the organization, first one first. */
  installations?: GithubInstallation[];
}

/**
 * Cast schema for the RepositoryAccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryAccess = core.cast.identity<RepositoryAccess>();

/**
 * Cast schema for mapping API responses to the RepositoryAccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryAccessResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'connected',
      'repos',
      'truncated',
      'stale',
      'account',
      'manageUrl',
      'installations',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connected: raw['connected'],
      repos: raw['repos'],
      truncated: raw['truncated'],
      stale: raw['stale'],
      account:
        raw['account'] == null ? raw['account'] : githubAccountResponse.parse(raw['account']),
      manageUrl: raw['manageUrl'],
      installations: Array.isArray(raw['installations'])
        ? (raw['installations'] as any[]).map((v: any) =>
            v == null ? v : githubInstallationResponse.parse(v),
          )
        : (raw['installations'] as any),
    };
  },
  ['connected', 'repos', 'truncated'],
);

/**
 * Cast schema for mapping the RepositoryAccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryAccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      connected: raw['connected'],
      repos: raw['repos'],
      truncated: raw['truncated'],
      stale: raw['stale'],
      account: raw['account'] == null ? raw['account'] : githubAccountRequest.parse(raw['account']),
      manageUrl: raw['manageUrl'],
      installations: Array.isArray(raw['installations'])
        ? (raw['installations'] as any[]).map((v: any) =>
            v == null ? v : githubInstallationRequest.parse(v),
          )
        : (raw['installations'] as any),
    };
  },
  ['connected', 'repos', 'truncated'],
);

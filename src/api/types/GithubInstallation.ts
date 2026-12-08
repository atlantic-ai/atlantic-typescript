import * as core from '../../core';
import {
  GithubAccount,
  githubAccount,
  githubAccountRequest,
  githubAccountResponse,
} from './GithubAccount';

export interface GithubInstallation {
  installationId: string;
  /** True for the organization’s first installation. */
  primary: boolean;
  /** The repositories this installation grants, as `owner/repo`. */
  repos: string[];
  /** True when it grants more repositories than could be listed. */
  truncated: boolean;
  account: GithubAccount | null;
  /** The installation’s settings page on GitHub, where its repository access is changed. */
  manageUrl: string | null;
  /** For a GitHub organization: the logins of its owners, the people GitHub lets change the installation’s access. Null for a personal account or when GitHub could not say. */
  owners: string[] | null;
}

/**
 * Cast schema for the GithubInstallation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const githubInstallation = core.cast.identity<GithubInstallation>();

/**
 * Cast schema for mapping API responses to the GithubInstallation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const githubInstallationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'installationId',
      'primary',
      'repos',
      'truncated',
      'account',
      'manageUrl',
      'owners',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      installationId: raw['installationId'],
      primary: raw['primary'],
      repos: raw['repos'],
      truncated: raw['truncated'],
      account:
        raw['account'] == null ? raw['account'] : githubAccountResponse.parse(raw['account']),
      manageUrl: raw['manageUrl'],
      owners: raw['owners'],
    };
  },
  ['installationId', 'primary', 'repos', 'truncated', 'account', 'manageUrl', 'owners'],
);

/**
 * Cast schema for mapping the GithubInstallation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const githubInstallationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      installationId: raw['installationId'],
      primary: raw['primary'],
      repos: raw['repos'],
      truncated: raw['truncated'],
      account: raw['account'] == null ? raw['account'] : githubAccountRequest.parse(raw['account']),
      manageUrl: raw['manageUrl'],
      owners: raw['owners'],
    };
  },
  ['installationId', 'primary', 'repos', 'truncated', 'account', 'manageUrl', 'owners'],
);

import * as core from '../../core';
import {
  SkillMetadata,
  skillMetadata,
  skillMetadataRequest,
  skillMetadataResponse,
} from './SkillMetadata';
import { SkillVisibility, skillVisibility } from './SkillVisibility';
import {
  SkillVersion,
  skillVersion,
  skillVersionRequest,
  skillVersionResponse,
} from './SkillVersion';
import {
  SkillInstallation,
  skillInstallation,
  skillInstallationRequest,
  skillInstallationResponse,
} from './SkillInstallation';

export interface Skill {
  id: string;
  slug: string;
  /** For your own skill, from its latest version; for a marketplace skill, from its published version. */
  name: string;
  description: string;
  category: string;
  publisher: string;
  metadata: SkillMetadata;
  /** The organization that owns the skill; null for one Atlantic publishes. */
  ownerOrganizationId: string | null;
  /** `private`: only the owning organization sees it. `marketplace`: every organization can install it. */
  visibility: SkillVisibility;
  /** A suspended skill cannot be installed, enabled or used. */
  suspended: boolean;
  latestVersion: SkillVersion | null;
  publishedVersion: SkillVersion | null;
  /** Newest first. Every version of your own skill; only the published ones of another organization’s. */
  versions: SkillVersion[];
  installation: SkillInstallation | null;
  createdAt: string;
  updatedAt: string;
}

export namespace Skill {
  export type Visibility = SkillVisibility;
  export const Visibility = SkillVisibility;
}

/**
 * Cast schema for the Skill model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const skill = core.cast.identity<Skill>();

/**
 * Cast schema for mapping API responses to the Skill application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const skillResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'slug',
      'name',
      'description',
      'category',
      'publisher',
      'metadata',
      'ownerOrganizationId',
      'visibility',
      'suspended',
      'latestVersion',
      'publishedVersion',
      'versions',
      'installation',
      'createdAt',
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
      id: raw['id'],
      slug: raw['slug'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      publisher: raw['publisher'],
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataResponse.parse(raw['metadata']),
      ownerOrganizationId: raw['ownerOrganizationId'],
      visibility: raw['visibility'],
      suspended: raw['suspended'],
      latestVersion:
        raw['latestVersion'] == null
          ? raw['latestVersion']
          : skillVersionResponse.parse(raw['latestVersion']),
      publishedVersion:
        raw['publishedVersion'] == null
          ? raw['publishedVersion']
          : skillVersionResponse.parse(raw['publishedVersion']),
      versions: Array.isArray(raw['versions'])
        ? (raw['versions'] as any[]).map((v: any) =>
            v == null ? v : skillVersionResponse.parse(v),
          )
        : (raw['versions'] as any),
      installation:
        raw['installation'] == null
          ? raw['installation']
          : skillInstallationResponse.parse(raw['installation']),
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'id',
    'slug',
    'name',
    'description',
    'category',
    'publisher',
    'metadata',
    'ownerOrganizationId',
    'visibility',
    'suspended',
    'latestVersion',
    'publishedVersion',
    'versions',
    'installation',
    'createdAt',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the Skill application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const skillRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      slug: raw['slug'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      publisher: raw['publisher'],
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataRequest.parse(raw['metadata']),
      ownerOrganizationId: raw['ownerOrganizationId'],
      visibility: raw['visibility'],
      suspended: raw['suspended'],
      latestVersion:
        raw['latestVersion'] == null
          ? raw['latestVersion']
          : skillVersionRequest.parse(raw['latestVersion']),
      publishedVersion:
        raw['publishedVersion'] == null
          ? raw['publishedVersion']
          : skillVersionRequest.parse(raw['publishedVersion']),
      versions: Array.isArray(raw['versions'])
        ? (raw['versions'] as any[]).map((v: any) => (v == null ? v : skillVersionRequest.parse(v)))
        : (raw['versions'] as any),
      installation:
        raw['installation'] == null
          ? raw['installation']
          : skillInstallationRequest.parse(raw['installation']),
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'id',
    'slug',
    'name',
    'description',
    'category',
    'publisher',
    'metadata',
    'ownerOrganizationId',
    'visibility',
    'suspended',
    'latestVersion',
    'publishedVersion',
    'versions',
    'installation',
    'createdAt',
    'updatedAt',
  ],
);

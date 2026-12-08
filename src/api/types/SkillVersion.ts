import * as core from '../../core';
import {
  SkillMetadata,
  skillMetadata,
  skillMetadataRequest,
  skillMetadataResponse,
} from './SkillMetadata';
import { SkillVersionStatus, skillVersionStatus } from './SkillVersionStatus';

export interface SkillVersion {
  id: string;
  skillId: string;
  /** Numbered from 1; each new version gets the next number. */
  version: number;
  name: string;
  description: string;
  category: string;
  /** The instructions the agent follows: the skill’s content without its frontmatter. */
  instructions: string;
  metadata: SkillMetadata;
  /** SHA-256 of `instructions`. A version never changes. */
  contentHash: string;
  /** A new version is a `draft`. Versions submitted to the marketplace move through review; only a `published` version is visible to other organizations. */
  status: SkillVersionStatus;
  /** What a marketplace reviewer said, if anything. */
  reviewNote: string | null;
  submittedAt: string | null;
  reviewedAt: string | null;
  createdAt: string;
  createdByUserId: string | null;
}

export namespace SkillVersion {
  export type Status = SkillVersionStatus;
  export const Status = SkillVersionStatus;
}

/**
 * Cast schema for the SkillVersion model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const skillVersion = core.cast.identity<SkillVersion>();

/**
 * Cast schema for mapping API responses to the SkillVersion application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const skillVersionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'skillId',
      'version',
      'name',
      'description',
      'category',
      'instructions',
      'metadata',
      'contentHash',
      'status',
      'reviewNote',
      'submittedAt',
      'reviewedAt',
      'createdAt',
      'createdByUserId',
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
      skillId: raw['skillId'],
      version: raw['version'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      instructions: raw['instructions'],
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataResponse.parse(raw['metadata']),
      contentHash: raw['contentHash'],
      status: raw['status'],
      reviewNote: raw['reviewNote'],
      submittedAt: raw['submittedAt'],
      reviewedAt: raw['reviewedAt'],
      createdAt: raw['createdAt'],
      createdByUserId: raw['createdByUserId'],
    };
  },
  [
    'id',
    'skillId',
    'version',
    'name',
    'description',
    'category',
    'instructions',
    'metadata',
    'contentHash',
    'status',
    'reviewNote',
    'submittedAt',
    'reviewedAt',
    'createdAt',
    'createdByUserId',
  ],
);

/**
 * Cast schema for mapping the SkillVersion application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const skillVersionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      skillId: raw['skillId'],
      version: raw['version'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      instructions: raw['instructions'],
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataRequest.parse(raw['metadata']),
      contentHash: raw['contentHash'],
      status: raw['status'],
      reviewNote: raw['reviewNote'],
      submittedAt: raw['submittedAt'],
      reviewedAt: raw['reviewedAt'],
      createdAt: raw['createdAt'],
      createdByUserId: raw['createdByUserId'],
    };
  },
  [
    'id',
    'skillId',
    'version',
    'name',
    'description',
    'category',
    'instructions',
    'metadata',
    'contentHash',
    'status',
    'reviewNote',
    'submittedAt',
    'reviewedAt',
    'createdAt',
    'createdByUserId',
  ],
);

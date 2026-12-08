import * as core from '../../core';

export interface Organization {
  /** Send it as `organizationId` on the other routes. */
  id: string;
  name: string;
  slug: string;
  /** The owner’s user id. */
  ownerId: string;
  /** The API path the organization’s logo is served from; null when it has none. */
  logoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Cast schema for the Organization model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const organization = core.cast.identity<Organization>();

/**
 * Cast schema for mapping API responses to the Organization application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const organizationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'slug',
      'ownerId',
      'logoUrl',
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
      name: raw['name'],
      slug: raw['slug'],
      ownerId: raw['ownerId'],
      logoUrl: raw['logoUrl'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  ['id', 'name', 'slug', 'ownerId', 'logoUrl', 'createdAt', 'updatedAt'],
);

/**
 * Cast schema for mapping the Organization application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const organizationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      slug: raw['slug'],
      ownerId: raw['ownerId'],
      logoUrl: raw['logoUrl'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  ['id', 'name', 'slug', 'ownerId', 'logoUrl', 'createdAt', 'updatedAt'],
);

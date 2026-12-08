import {
  ListWikiEntriesRequestSort,
  listWikiEntriesRequestSort,
} from '../../types/ListWikiEntriesRequestSort';
import {
  ListWikiEntriesRequestDirection,
  listWikiEntriesRequestDirection,
} from '../../types/ListWikiEntriesRequestDirection';
import {
  ListWikiEntriesRequestScope,
  listWikiEntriesRequestScope,
} from '../../types/ListWikiEntriesRequestScope';
import {
  ListWikiEntriesRequestKind,
  listWikiEntriesRequestKind,
} from '../../types/ListWikiEntriesRequestKind';
import {
  ListWikiEntriesRequestSource,
  listWikiEntriesRequestSource,
} from '../../types/ListWikiEntriesRequestSource';
import {
  ListWikiEntriesRequestStatus,
  listWikiEntriesRequestStatus,
} from '../../types/ListWikiEntriesRequestStatus';

export interface ListWikiEntriesRequest {
  /** The organization whose wiki to list. */
  organizationId: string;
  /** Which page to return. */
  page?: number;
  /** Entries per page. */
  limit?: number;
  /** What to order the entries by. */
  sort?: ListWikiEntriesRequestSort;
  /** Sort order. */
  direction?: ListWikiEntriesRequestDirection;
  /** Words to look for in the entries' text. */
  search?: string;
  /** Only entries for this repository, as `owner/repo`. */
  repository?: string;
  /** Only repository-scoped or only organization-wide entries. */
  scope?: ListWikiEntriesRequestScope;
  /** Only facts or only lessons. */
  kind?: ListWikiEntriesRequestKind;
  /** Only entries that first came from this source. */
  source?: ListWikiEntriesRequestSource;
  /** Only entries in this status. */
  status?: ListWikiEntriesRequestStatus;
  /** Only entries this run used. */
  runId?: string;
  /** Only these entries: ids, comma-separated or repeated, 50 at most. */
  ids?: string | string[];
  /** Only entries with at least this confidence, from 0 to 1. */
  minConfidence?: number;
}

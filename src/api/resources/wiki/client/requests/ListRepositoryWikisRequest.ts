export interface ListRepositoryWikisRequest {
  /** The organization whose repositories to list. */
  organizationId: string;
  /** Also list the repositories the organization hid. */
  includeHidden?: boolean;
  /** Read the repository list from GitHub again instead of the cached one. Only an owner or admin can force this; for anyone else it is ignored. */
  refresh?: boolean;
}

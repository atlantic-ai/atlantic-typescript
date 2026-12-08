export interface ListRepositoriesRequest {
  /** The organization whose repositories to list. */
  organizationId: string;
  /** Read the list from GitHub again instead of the cached one, for example right after changing access on GitHub. Only an owner or admin can ask for this. */
  refresh?: boolean;
}

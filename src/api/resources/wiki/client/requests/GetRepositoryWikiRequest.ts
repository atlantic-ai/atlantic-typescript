export interface GetRepositoryWikiRequest {
  /** The repository wiki id, from `GET /wiki/repositories` or a generation. */
  id: string;
  /** The organization the repository belongs to. */
  organizationId: string;
}

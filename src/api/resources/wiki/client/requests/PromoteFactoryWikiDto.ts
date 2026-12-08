export interface PromoteFactoryWikiDto {
  /** The wiki entry id. */
  id: string;
  /** The organization the entry belongs to. */
  organizationId: string;
  /** Why the entry holds for every repository. */
  rationale: string;
}

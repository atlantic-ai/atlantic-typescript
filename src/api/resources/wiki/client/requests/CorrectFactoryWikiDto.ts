export interface CorrectFactoryWikiDto {
  /** The wiki entry id. */
  id: string;
  /** The organization the entry belongs to. */
  organizationId: string;
  /** The entry's corrected text, as the agent should read it. */
  canonicalText: string;
  /** Why the correction is right. Kept with the new version. */
  rationale: string;
}

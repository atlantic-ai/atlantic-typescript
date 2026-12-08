export interface GetWikiEntryRequest {
  /** The wiki entry id. */
  id: string;
  /** The organization the entry belongs to. */
  organizationId: string;
  /** Which page of the entry's evidence to return. */
  receiptPage?: number;
  /** How many pieces of evidence per page. */
  receiptLimit?: number;
  /** Which page of the runs that used the entry to return. */
  applicationPage?: number;
  /** How many runs per page. */
  applicationLimit?: number;
}

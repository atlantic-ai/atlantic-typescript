export interface ListSessionsRequest {
  /** The organization. */
  organizationId: string;
  /** The `id` of the last session of the page before. */
  cursor?: string;
  /** Sessions per page, 1 to 100. Default 50. */
  limit?: number;
}

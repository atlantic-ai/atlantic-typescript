export interface CountRunsRequest {
  /** The organization whose runs to read. */
  organizationId: string;
  /** Exact owner/repo from PRs, routing or a single target. */
  repository?: string;
  /** Literal text in a run title or summary. */
  search?: string;
}

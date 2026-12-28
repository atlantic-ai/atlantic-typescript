export interface ListRunsRequest {
  /** The organization whose runs to read. */
  organizationId: string;
  /** The `id` of the last run of the previous page. */
  cursor?: string;
  /** Runs per page, from 1 to 100. Defaults to 50. */
  limit?: number;
  /** Only runs with one of these outcomes, comma-separated (at most 20). A run's outcome is its pull requests' `merged` or `closed` once they have ended, and its status until then. */
  outcome?: string;
  /** Only runs with none of these outcomes, comma-separated (at most 20). */
  exceptOutcome?: string;
  /** Exact owner/repo from PRs, routing or a single target. */
  repository?: string;
  /** Literal text in a run title or summary. */
  search?: string;
}

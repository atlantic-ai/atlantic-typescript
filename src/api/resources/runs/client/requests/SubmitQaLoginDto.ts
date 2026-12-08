export interface SubmitQaLoginDto {
  /** The run id. */
  id: string;
  /** The account the QA agent signs in as (email or username). */
  email: string;
  /** The password for that account. */
  password: string;
}

import { AtlanticEnvironment } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { resolveApiKeyAuthHeaders } from './http/auth';
import { RUNTIME } from './http/utils/runtime';
import { RunsClient } from './api/resources/runs';
import { SessionsClient } from './api/resources/sessions';
import { RulesClient } from './api/resources/rules';
import { SkillsClient } from './api/resources/skills';
import { WikiClient } from './api/resources/wiki';
import { OrganizationsClient } from './api/resources/organizations';
import { RepositoriesClient } from './api/resources/repositories';
import { HealthClient } from './api/resources/health';

export declare namespace AtlanticClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

export class AtlanticClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _runs: RunsClient | undefined;

  protected _sessions: SessionsClient | undefined;

  protected _rules: RulesClient | undefined;

  protected _skills: SkillsClient | undefined;

  protected _wiki: WikiClient | undefined;

  protected _organizations: OrganizationsClient | undefined;

  protected _repositories: RepositoriesClient | undefined;

  protected _health: HealthClient | undefined;

  constructor(options: BaseClientOptions) {
    this._options = normalizeClientOptions(options);
  }

  public get runs(): RunsClient {
    return (this._runs ??= new RunsClient(this._options));
  }

  public get sessions(): SessionsClient {
    return (this._sessions ??= new SessionsClient(this._options));
  }

  public get rules(): RulesClient {
    return (this._rules ??= new RulesClient(this._options));
  }

  public get skills(): SkillsClient {
    return (this._skills ??= new SkillsClient(this._options));
  }

  public get wiki(): WikiClient {
    return (this._wiki ??= new WikiClient(this._options));
  }

  public get organizations(): OrganizationsClient {
    return (this._organizations ??= new OrganizationsClient(this._options));
  }

  public get repositories(): RepositoriesClient {
    return (this._repositories ??= new RepositoriesClient(this._options));
  }

  public get health(): HealthClient {
    return (this._health ??= new HealthClient(this._options));
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const resolvedAuthHeaders = await resolveApiKeyAuthHeaders(
      this._options,
      async () => (await Supplier.get(this._options.apiKey)) ?? process.env?.['ATLANTIC_API_KEY'],
      'Authorization',
      'ApiKey',
    );
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': '@getatlantic/sdk',
      'X-Fern-SDK-Version': '0.1.0',
      'User-Agent': '@getatlantic/sdk/0.1.0',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl: this._options.baseUrl ?? this._options.environment,
        headers: { ...identityHeaders, ...this._options.headers },
        authHeaders: {
          ...resolvedAuthHeaders,
        },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}

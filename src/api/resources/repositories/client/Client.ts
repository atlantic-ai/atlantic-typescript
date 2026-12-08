import * as core from '../../../../core';
import type * as Atlantic from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { AtlanticError } from '../../../../http/errors/throwable-error';
import { requireCredential, resolveApiKeyAuthHeaders } from '../../../../http/auth';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { AtlanticEnvironment } from '../../../../http/environment';
import { RepositoryAccess, repositoryAccessResponse } from '../../../types/RepositoryAccess';
import { Error_ } from '../../../types/Error_';
import { ListRepositoriesRequest } from './requests';

export declare namespace RepositoriesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Repositories operations.
 * Provides methods to interact with Repositories-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RepositoriesClient extends BaseService {
  protected listRepositoriesConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listRepositories.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListRepositoriesConfig(config: Partial<BaseClientOptions>): this {
    this.listRepositoriesConfig = config;
    return this;
  }

  /**
   * The GitHub repositories the organization’s Atlantic GitHub App installations can access, as `owner/repo`, the form `targetRepos` takes in `POST /runs`. A run can work only on a repository listed here that the organization has also selected for Atlantic in its settings. Change which repositories an installation grants on GitHub, at `manageUrl`.
   * @param {Atlantic.ListRepositoriesRequest} request
   * @param {RepositoriesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RepositoryAccess>} - The repositories the organization’s GitHub access grants.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.repositories.listRepositories({
   *         organizationId: "organizationId"
   *     })
   */
  listRepositories(
    request: Atlantic.ListRepositoriesRequest,
    requestOptions?: RepositoriesClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RepositoryAccess> {
    return HttpResponsePromise.fromPromise(this.__listRepositories(request, requestOptions));
  }
  private async __listRepositories(
    request: Atlantic.ListRepositoriesRequest,
    requestOptions?: RepositoriesClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RepositoryAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.listRepositoriesConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/github/repos')
      .setRequestSchema(core.cast.identity<unknown>())
      .addAuthHeaders(
        await resolveApiKeyAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.apiKey)) ?? process.env?.['ATLANTIC_API_KEY'],
              "Please provide 'apiKey' when initializing the client, or set the 'ATLANTIC_API_KEY' environment variable",
            ),
          'Authorization',
          'ApiKey',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: repositoryAccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addQueryParam({
        key: 'refresh',
        value: request.refresh,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RepositoryAccess>(_request);
  }
}

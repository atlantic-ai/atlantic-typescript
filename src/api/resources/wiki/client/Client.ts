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
import { WikiEntryList, wikiEntryListResponse } from '../../../types/WikiEntryList';
import { Error_ } from '../../../types/Error_';
import {
  CorrectFactoryWikiDto,
  DeactivateFactoryWikiDto,
  DeleteFactoryWikiDto,
  GetRepositoryWikiRequest,
  GetWikiEntryRequest,
  ListRepositoryWikisRequest,
  ListWikiEntriesRequest,
  PromoteFactoryWikiDto,
} from './requests';
import { WikiEntryDetail, wikiEntryDetailResponse } from '../../../types/WikiEntryDetail';
import { deleteFactoryWikiDtoRequest } from '../types/DeleteFactoryWikiDto';
import { WikiEntryDeleted, wikiEntryDeletedResponse } from '../../../types/WikiEntryDeleted';
import { correctFactoryWikiDtoRequest } from '../types/CorrectFactoryWikiDto';
import { deactivateFactoryWikiDtoRequest } from '../types/DeactivateFactoryWikiDto';
import { promoteFactoryWikiDtoRequest } from '../types/PromoteFactoryWikiDto';
import { RepositoryWikiList, repositoryWikiListResponse } from '../../../types/RepositoryWikiList';
import { RepositoryWiki, repositoryWikiResponse } from '../../../types/RepositoryWiki';
import {
  GenerateFactoryDeepWikiDto,
  generateFactoryDeepWikiDtoRequest,
} from '../types/GenerateFactoryDeepWikiDto';
import {
  RepositoryWikiGeneration,
  repositoryWikiGenerationResponse,
} from '../../../types/RepositoryWikiGeneration';

export declare namespace WikiClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Wiki operations.
 * Provides methods to interact with Wiki-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WikiClient extends BaseService {
  protected listWikiEntriesConfig?: Partial<BaseClientOptions>;

  protected getWikiEntryConfig?: Partial<BaseClientOptions>;

  protected deleteWikiEntryConfig?: Partial<BaseClientOptions>;

  protected correctWikiEntryConfig?: Partial<BaseClientOptions>;

  protected deactivateWikiEntryConfig?: Partial<BaseClientOptions>;

  protected applyWikiEntryToEveryRepositoryConfig?: Partial<BaseClientOptions>;

  protected listRepositoryWikisConfig?: Partial<BaseClientOptions>;

  protected getRepositoryWikiConfig?: Partial<BaseClientOptions>;

  protected generateRepositoryWikiConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listWikiEntries.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListWikiEntriesConfig(config: Partial<BaseClientOptions>): this {
    this.listWikiEntriesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getWikiEntry.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetWikiEntryConfig(config: Partial<BaseClientOptions>): this {
    this.getWikiEntryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deleteWikiEntry.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteWikiEntryConfig(config: Partial<BaseClientOptions>): this {
    this.deleteWikiEntryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for correctWikiEntry.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCorrectWikiEntryConfig(config: Partial<BaseClientOptions>): this {
    this.correctWikiEntryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deactivateWikiEntry.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeactivateWikiEntryConfig(config: Partial<BaseClientOptions>): this {
    this.deactivateWikiEntryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for applyWikiEntryToEveryRepository.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setApplyWikiEntryToEveryRepositoryConfig(config: Partial<BaseClientOptions>): this {
    this.applyWikiEntryToEveryRepositoryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listRepositoryWikis.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListRepositoryWikisConfig(config: Partial<BaseClientOptions>): this {
    this.listRepositoryWikisConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getRepositoryWiki.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetRepositoryWikiConfig(config: Partial<BaseClientOptions>): this {
    this.getRepositoryWikiConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for generateRepositoryWiki.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGenerateRepositoryWikiConfig(config: Partial<BaseClientOptions>): this {
    this.generateRepositoryWikiConfig = config;
    return this;
  }

  /**
   * The entries Atlantic has learned about the organization’s repositories, from its GitHub and Linear activity and from its own runs, plus the ones people wrote. Filter, sort and page through them; by default the most recently used come first.
   * @param {Atlantic.ListWikiEntriesRequest} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WikiEntryList>} - One page of entries.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.listWikiEntries({
   *         organizationId: "organizationId"
   *     })
   */
  listWikiEntries(
    request: Atlantic.ListWikiEntriesRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WikiEntryList> {
    return HttpResponsePromise.fromPromise(this.__listWikiEntries(request, requestOptions));
  }
  private async __listWikiEntries(
    request: Atlantic.ListWikiEntriesRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WikiEntryList>> {
    const resolvedConfig = this.getResolvedConfig(this.listWikiEntriesConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/wiki')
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
        schema: wikiEntryListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'page',
        value: request.page,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'sort',
        value: request.sort,
      })
      .addQueryParam({
        key: 'direction',
        value: request.direction,
      })
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'repository',
        value: request.repository,
      })
      .addQueryParam({
        key: 'scope',
        value: request.scope,
      })
      .addQueryParam({
        key: 'kind',
        value: request.kind,
      })
      .addQueryParam({
        key: 'source',
        value: request.source,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'runId',
        value: request.runId,
      })
      .addQueryParam({
        key: 'ids',
        value: request.ids,
      })
      .addQueryParam({
        key: 'minConfidence',
        value: request.minConfidence,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.WikiEntryList>(_request);
  }

  /**
   * The entry with its versions, the evidence behind it and the runs that used it. Evidence and runs are paged separately.
   * @param {Atlantic.GetWikiEntryRequest} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WikiEntryDetail>} - The entry.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.getWikiEntry({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  getWikiEntry(
    request: Atlantic.GetWikiEntryRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WikiEntryDetail> {
    return HttpResponsePromise.fromPromise(this.__getWikiEntry(request, requestOptions));
  }
  private async __getWikiEntry(
    request: Atlantic.GetWikiEntryRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WikiEntryDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.getWikiEntryConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/wiki/{id}')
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
        schema: wikiEntryDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addQueryParam({
        key: 'receiptPage',
        value: request.receiptPage,
      })
      .addQueryParam({
        key: 'receiptLimit',
        value: request.receiptLimit,
      })
      .addQueryParam({
        key: 'applicationPage',
        value: request.applicationPage,
      })
      .addQueryParam({
        key: 'applicationLimit',
        value: request.applicationLimit,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.WikiEntryDetail>(_request);
  }

  /**
   * Deletes the entry for good. This cannot be undone: to only stop it being used, deactivate it. The body must be `{"confirmation": "DELETE"}`.
   * @param {Atlantic.DeleteFactoryWikiDto} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WikiEntryDeleted>} - The entry was deleted.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.deleteWikiEntry({
   *         id: "id",
   *         organizationId: "organizationId",
   *         confirmation: "DELETE"
   *     })
   */
  deleteWikiEntry(
    request: Atlantic.DeleteFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WikiEntryDeleted> {
    return HttpResponsePromise.fromPromise(this.__deleteWikiEntry(request, requestOptions));
  }
  private async __deleteWikiEntry(
    request: Atlantic.DeleteFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WikiEntryDeleted>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteWikiEntryConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('DELETE')
      .setPath('/wiki/{id}')
      .setRequestSchema(deleteFactoryWikiDtoRequest)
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
        schema: wikiEntryDeletedResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ confirmation: request.confirmation })
      .build();
    return this.client.callWithRawResponse<Atlantic.WikiEntryDeleted>(_request);
  }

  /**
   * Replaces an active entry’s text with yours. The entry is superseded by a new version carrying your text and rationale, which new work uses from then on.
   * @param {Atlantic.CorrectFactoryWikiDto} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WikiEntryDetail>} - The new version of the entry.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.correctWikiEntry({
   *         id: "id",
   *         organizationId: "organizationId",
   *         canonicalText: "canonicalText",
   *         rationale: "rationale"
   *     })
   */
  correctWikiEntry(
    request: Atlantic.CorrectFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WikiEntryDetail> {
    return HttpResponsePromise.fromPromise(this.__correctWikiEntry(request, requestOptions));
  }
  private async __correctWikiEntry(
    request: Atlantic.CorrectFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WikiEntryDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.correctWikiEntryConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/wiki/{id}/correct')
      .setRequestSchema(correctFactoryWikiDtoRequest)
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
        schema: wikiEntryDetailResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        organizationId: request.organizationId,
        canonicalText: request.canonicalText,
        rationale: request.rationale,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.WikiEntryDetail>(_request);
  }

  /**
   * New work stops using the entry. It stays in the wiki, marked `deactivated`, with its history and evidence.
   * @param {Atlantic.DeactivateFactoryWikiDto} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WikiEntryDetail>} - The deactivated entry.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.deactivateWikiEntry({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  deactivateWikiEntry(
    request: Atlantic.DeactivateFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WikiEntryDetail> {
    return HttpResponsePromise.fromPromise(this.__deactivateWikiEntry(request, requestOptions));
  }
  private async __deactivateWikiEntry(
    request: Atlantic.DeactivateFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WikiEntryDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.deactivateWikiEntryConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/wiki/{id}/deactivate')
      .setRequestSchema(deactivateFactoryWikiDtoRequest)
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
        schema: wikiEntryDetailResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ organizationId: request.organizationId })
      .build();
    return this.client.callWithRawResponse<Atlantic.WikiEntryDetail>(_request);
  }

  /**
   * Promotes an active repository entry to organization scope, so work in every repository uses it. If the organization already has the same entry, the evidence is added to that one. An entry that is already organization-wide is returned as it is.
   * @param {Atlantic.PromoteFactoryWikiDto} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WikiEntryDetail>} - The organization-wide entry.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.applyWikiEntryToEveryRepository({
   *         id: "id",
   *         organizationId: "organizationId",
   *         rationale: "rationale"
   *     })
   */
  applyWikiEntryToEveryRepository(
    request: Atlantic.PromoteFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WikiEntryDetail> {
    return HttpResponsePromise.fromPromise(
      this.__applyWikiEntryToEveryRepository(request, requestOptions),
    );
  }
  private async __applyWikiEntryToEveryRepository(
    request: Atlantic.PromoteFactoryWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WikiEntryDetail>> {
    const resolvedConfig = this.getResolvedConfig(
      this.applyWikiEntryToEveryRepositoryConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/wiki/{id}/promote')
      .setRequestSchema(promoteFactoryWikiDtoRequest)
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
        schema: wikiEntryDetailResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ organizationId: request.organizationId, rationale: request.rationale })
      .build();
    return this.client.callWithRawResponse<Atlantic.WikiEntryDetail>(_request);
  }

  /**
   * Every repository the organization’s GitHub access grants, with the state of its repository wiki: whether one was generated, is being generated, or failed.
   * @param {Atlantic.ListRepositoryWikisRequest} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RepositoryWikiList>} - The repositories and their wikis.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.listRepositoryWikis({
   *         organizationId: "organizationId"
   *     })
   */
  listRepositoryWikis(
    request: Atlantic.ListRepositoryWikisRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RepositoryWikiList> {
    return HttpResponsePromise.fromPromise(this.__listRepositoryWikis(request, requestOptions));
  }
  private async __listRepositoryWikis(
    request: Atlantic.ListRepositoryWikisRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RepositoryWikiList>> {
    const resolvedConfig = this.getResolvedConfig(this.listRepositoryWikisConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/wiki/repositories')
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
        schema: repositoryWikiListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addQueryParam({
        key: 'includeHidden',
        value: request.includeHidden,
      })
      .addQueryParam({
        key: 'refresh',
        value: request.refresh,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RepositoryWikiList>(_request);
  }

  /**
   * The repository wiki with its published pages, each citing the source lines it is based on, and its latest generation.
   * @param {Atlantic.GetRepositoryWikiRequest} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RepositoryWiki>} - The repository wiki.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.getRepositoryWiki({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  getRepositoryWiki(
    request: Atlantic.GetRepositoryWikiRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RepositoryWiki> {
    return HttpResponsePromise.fromPromise(this.__getRepositoryWiki(request, requestOptions));
  }
  private async __getRepositoryWiki(
    request: Atlantic.GetRepositoryWikiRequest,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RepositoryWiki>> {
    const resolvedConfig = this.getResolvedConfig(this.getRepositoryWikiConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/wiki/repositories/{id}')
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
        schema: repositoryWikiResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RepositoryWiki>(_request);
  }

  /**
   * Starts writing the repository’s wiki, or writing it again from the latest commit. It runs in the background: follow `job.progress` with `GET /wiki/repositories/{id}`. If a generation is already under way, that one is returned instead of starting another. The repository must be one the organization’s GitHub access grants.
   * @param {Atlantic.GenerateFactoryDeepWikiDto} request
   * @param {WikiClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RepositoryWikiGeneration>} - The generation, queued or already under way.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.wiki.generateRepositoryWiki({
   *         organizationId: "organizationId",
   *         repository: "repository"
   *     })
   */
  generateRepositoryWiki(
    request: Atlantic.GenerateFactoryDeepWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RepositoryWikiGeneration> {
    return HttpResponsePromise.fromPromise(this.__generateRepositoryWiki(request, requestOptions));
  }
  private async __generateRepositoryWiki(
    request: Atlantic.GenerateFactoryDeepWikiDto,
    requestOptions?: WikiClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RepositoryWikiGeneration>> {
    const resolvedConfig = this.getResolvedConfig(
      this.generateRepositoryWikiConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/wiki/repositories/generate')
      .setRequestSchema(generateFactoryDeepWikiDtoRequest)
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
        schema: repositoryWikiGenerationResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.RepositoryWikiGeneration>(_request);
  }
}

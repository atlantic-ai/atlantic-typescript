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
import { RunListItem, runListItemResponse } from '../../../types/RunListItem';
import { Error_ } from '../../../types/Error_';
import {
  CancelRunRequest,
  ChangeWhoSeesRunRequest,
  CountRunsRequest,
  GetRunRequest,
  GetRunsCodeChangesRequest,
  GetRunsTestCoverageRequest,
  GetRunsTimelineRequest,
  GetSignInLinkToRunsPreviewRequest,
  GetWhoSeesRunRequest,
  ListRunsPreviewShareLinksRequest,
  ListRunsRequest,
  ListRunsTestRecordingsRequest,
  RequestFixesDto,
  RerunRunDto,
  RevokePreviewShareLinkRequest,
  ShareRunRequest,
  ShareRunsPreviewRequest,
  SubmitQaLoginDto,
} from './requests';
import { StartRunDto, startRunDtoRequest } from '../types/StartRunDto';
import { Run, runResponse } from '../../../types/Run';
import { RunDetail, runDetailResponse } from '../../../types/RunDetail';
import { WorkAccess, workAccessResponse } from '../../../types/WorkAccess';
import {
  UpdateFactoryWorkAccessDto,
  updateFactoryWorkAccessDtoRequest,
} from '../../../types/UpdateFactoryWorkAccessDto';
import {
  ReplaceFactoryWorkGrantsDto,
  replaceFactoryWorkGrantsDtoRequest,
} from '../../../types/ReplaceFactoryWorkGrantsDto';
import { RunFileDiff, runFileDiffResponse } from '../../../types/RunFileDiff';
import { PreviewAccess, previewAccessResponse } from '../../../types/PreviewAccess';
import { PreviewShare, previewShareResponse } from '../../../types/PreviewShare';
import {
  PreviewShareRevoked,
  previewShareRevokedResponse,
} from '../../../types/PreviewShareRevoked';
import { RunQaCoverage, runQaCoverageResponse } from '../../../types/RunQaCoverage';
import { submitQaLoginDtoRequest } from '../types/SubmitQaLoginDto';
import { QaLoginReceipt, qaLoginReceiptResponse } from '../../../types/QaLoginReceipt';
import { RunRecordings, runRecordingsResponse } from '../../../types/RunRecordings';
import { requestFixesDtoRequest } from '../types/RequestFixesDto';
import { rerunRunDtoRequest } from '../types/RerunRunDto';
import { RunTimelineEvent, runTimelineEventResponse } from '../../../types/RunTimelineEvent';
import { RunCounts, runCountsResponse } from '../../../types/RunCounts';

export declare namespace RunsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Runs operations.
 * Provides methods to interact with Runs-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RunsClient extends BaseService {
  protected listRunsConfig?: Partial<BaseClientOptions>;

  protected startRunConfig?: Partial<BaseClientOptions>;

  protected getRunConfig?: Partial<BaseClientOptions>;

  protected getWhoSeesRunConfig?: Partial<BaseClientOptions>;

  protected changeWhoSeesRunConfig?: Partial<BaseClientOptions>;

  protected shareRunConfig?: Partial<BaseClientOptions>;

  protected cancelRunConfig?: Partial<BaseClientOptions>;

  protected getRunsCodeChangesConfig?: Partial<BaseClientOptions>;

  protected getSignInLinkToRunsPreviewConfig?: Partial<BaseClientOptions>;

  protected listRunsPreviewShareLinksConfig?: Partial<BaseClientOptions>;

  protected shareRunsPreviewConfig?: Partial<BaseClientOptions>;

  protected revokePreviewShareLinkConfig?: Partial<BaseClientOptions>;

  protected getRunsTestCoverageConfig?: Partial<BaseClientOptions>;

  protected giveRunLoginForItsTestsConfig?: Partial<BaseClientOptions>;

  protected listRunsTestRecordingsConfig?: Partial<BaseClientOptions>;

  protected requestFixesOnRunsPullRequestConfig?: Partial<BaseClientOptions>;

  protected runFinishedRunAgainConfig?: Partial<BaseClientOptions>;

  protected getRunsTimelineConfig?: Partial<BaseClientOptions>;

  protected countRunsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listRuns.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListRunsConfig(config: Partial<BaseClientOptions>): this {
    this.listRunsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for startRun.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStartRunConfig(config: Partial<BaseClientOptions>): this {
    this.startRunConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getRun.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetRunConfig(config: Partial<BaseClientOptions>): this {
    this.getRunConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getWhoSeesRun.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetWhoSeesRunConfig(config: Partial<BaseClientOptions>): this {
    this.getWhoSeesRunConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for changeWhoSeesRun.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setChangeWhoSeesRunConfig(config: Partial<BaseClientOptions>): this {
    this.changeWhoSeesRunConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for shareRun.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareRunConfig(config: Partial<BaseClientOptions>): this {
    this.shareRunConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for cancelRun.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelRunConfig(config: Partial<BaseClientOptions>): this {
    this.cancelRunConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getRunsCodeChanges.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetRunsCodeChangesConfig(config: Partial<BaseClientOptions>): this {
    this.getRunsCodeChangesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSignInLinkToRunsPreview.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSignInLinkToRunsPreviewConfig(config: Partial<BaseClientOptions>): this {
    this.getSignInLinkToRunsPreviewConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listRunsPreviewShareLinks.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListRunsPreviewShareLinksConfig(config: Partial<BaseClientOptions>): this {
    this.listRunsPreviewShareLinksConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for shareRunsPreview.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareRunsPreviewConfig(config: Partial<BaseClientOptions>): this {
    this.shareRunsPreviewConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokePreviewShareLink.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokePreviewShareLinkConfig(config: Partial<BaseClientOptions>): this {
    this.revokePreviewShareLinkConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getRunsTestCoverage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetRunsTestCoverageConfig(config: Partial<BaseClientOptions>): this {
    this.getRunsTestCoverageConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for giveRunLoginForItsTests.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGiveRunLoginForItsTestsConfig(config: Partial<BaseClientOptions>): this {
    this.giveRunLoginForItsTestsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listRunsTestRecordings.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListRunsTestRecordingsConfig(config: Partial<BaseClientOptions>): this {
    this.listRunsTestRecordingsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for requestFixesOnRunsPullRequest.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRequestFixesOnRunsPullRequestConfig(config: Partial<BaseClientOptions>): this {
    this.requestFixesOnRunsPullRequestConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for runFinishedRunAgain.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRunFinishedRunAgainConfig(config: Partial<BaseClientOptions>): this {
    this.runFinishedRunAgainConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getRunsTimeline.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetRunsTimelineConfig(config: Partial<BaseClientOptions>): this {
    this.getRunsTimelineConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for countRuns.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCountRunsConfig(config: Partial<BaseClientOptions>): this {
    this.countRunsConfig = config;
    return this;
  }

  /**
   * The organization's runs, newest first, a page at a time. For the next page, pass the `id` of the last run you have as `cursor`; a page shorter than `limit` is the last one.
   * @param {Atlantic.ListRunsRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunListItem[]>} - One page of runs.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.listRuns({
   *         organizationId: "organizationId"
   *     })
   */
  listRuns(
    request: Atlantic.ListRunsRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunListItem[]> {
    return HttpResponsePromise.fromPromise(this.__listRuns(request, requestOptions));
  }
  private async __listRuns(
    request: Atlantic.ListRunsRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunListItem[]>> {
    const resolvedConfig = this.getResolvedConfig(this.listRunsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs')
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
        schema: core.cast.list(runListItemResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'outcome',
        value: request.outcome,
      })
      .addQueryParam({
        key: 'exceptOutcome',
        value: request.exceptOutcome,
      })
      .addQueryParam({
        key: 'repository',
        value: request.repository,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunListItem[]>(_request);
  }

  /**
 * Queues a run on the organization's repositories and answers at once. With a `task`, the run works on that task; without one, it looks through the organization's connected sources for a problem worth fixing. Follow it with `GET /runs/{id}` or `GET /runs/{id}/timeline`.
A task start is safe to retry: the same `streamId` returns the run the first request started instead of starting another.
 * @param {Atlantic.StartRunDto} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<Atlantic.Run>} - The run, queued.
 *
 * @throws {@link Atlantic.BadRequestError}
 * @throws {@link Atlantic.UnauthorizedError}
 * @throws {@link Atlantic.TooManyRequestsError}
 * @throws {@link errors.AtlanticError}
 * @throws {@link errors.AtlanticTimeoutError}
 *
 * @example
 *     await client.runs.startRun({
 *         organizationId: "organizationId",
 *         streamId: "streamId"
 *     })
 */
  startRun(
    request: Atlantic.StartRunDto,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Run> {
    return HttpResponsePromise.fromPromise(this.__startRun(request, requestOptions));
  }
  private async __startRun(
    request: Atlantic.StartRunDto,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Run>> {
    const resolvedConfig = this.getResolvedConfig(this.startRunConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/runs')
      .setRequestSchema(startRunDtoRequest)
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
        schema: runResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.Run>(_request);
  }

  /**
   * The run as it stands now, with what to do about it when it did not finish cleanly (`remedy`) and what it was charged.
   * @param {Atlantic.GetRunRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunDetail>} - The run.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.getRun({
   *         id: "id"
   *     })
   */
  getRun(
    request: Atlantic.GetRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunDetail> {
    return HttpResponsePromise.fromPromise(this.__getRun(request, requestOptions));
  }
  private async __getRun(
    request: Atlantic.GetRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.getRunConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}')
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
        schema: runDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunDetail>(_request);
  }

  /**
   * The run’s visibility, what the organization may do with it, and every member and group it is shared with.
   * @param {Atlantic.GetWhoSeesRunRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WorkAccess>} - Who sees the run.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.getWhoSeesRun({
   *         id: "id"
   *     })
   */
  getWhoSeesRun(
    request: Atlantic.GetWhoSeesRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WorkAccess> {
    return HttpResponsePromise.fromPromise(this.__getWhoSeesRun(request, requestOptions));
  }
  private async __getWhoSeesRun(
    request: Atlantic.GetWhoSeesRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WorkAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.getWhoSeesRunConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/access')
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
        schema: workAccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.WorkAccess>(_request);
  }

  /**
   * Changes the run’s `visibility` or `orgAccess`; fields left out stay as they are. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.
   * @param {Atlantic.ChangeWhoSeesRunRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WorkAccess>} - Who sees the run now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.changeWhoSeesRun({
   *         id: "id",
   *         body: {}
   *     })
   */
  changeWhoSeesRun(
    request: Atlantic.ChangeWhoSeesRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WorkAccess> {
    return HttpResponsePromise.fromPromise(this.__changeWhoSeesRun(request, requestOptions));
  }
  private async __changeWhoSeesRun(
    request: Atlantic.ChangeWhoSeesRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WorkAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.changeWhoSeesRunConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/runs/{id}/access')
      .setRequestSchema(updateFactoryWorkAccessDtoRequest)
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
        schema: workAccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request.body)
      .build();
    return this.client.callWithRawResponse<Atlantic.WorkAccess>(_request);
  }

  /**
   * Replaces every member and group the run is shared with. Each must belong to the organization. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.
   * @param {Atlantic.ShareRunRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WorkAccess>} - Who sees the run now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.shareRun({
   *         id: "id",
   *         body: {
   *             grants: [{
   *                 principalType: "user",
   *                 principalId: "principalId",
   *                 access: "view"
   *             }]
   *         }
   *     })
   */
  shareRun(
    request: Atlantic.ShareRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WorkAccess> {
    return HttpResponsePromise.fromPromise(this.__shareRun(request, requestOptions));
  }
  private async __shareRun(
    request: Atlantic.ShareRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WorkAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.shareRunConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PUT')
      .setPath('/runs/{id}/access/grants')
      .setRequestSchema(replaceFactoryWorkGrantsDtoRequest)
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
        schema: workAccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request.body)
      .build();
    return this.client.callWithRawResponse<Atlantic.WorkAccess>(_request);
  }

  /**
   * Stops a queued or running run.
   * @param {Atlantic.CancelRunRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Run>} - The cancelled run.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.ConflictError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.cancelRun({
   *         id: "id"
   *     })
   */
  cancelRun(
    request: Atlantic.CancelRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Run> {
    return HttpResponsePromise.fromPromise(this.__cancelRun(request, requestOptions));
  }
  private async __cancelRun(
    request: Atlantic.CancelRunRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Run>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelRunConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/runs/{id}/cancel')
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
        schema: runResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.Run>(_request);
  }

  /**
   * The changes in each of the run's pull requests, file by file, as GitHub has them now. Empty until the run opens a pull request.
   * @param {Atlantic.GetRunsCodeChangesRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunFileDiff[]>} - The changed files.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.getRunsCodeChanges({
   *         id: "id"
   *     })
   */
  getRunsCodeChanges(
    request: Atlantic.GetRunsCodeChangesRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunFileDiff[]> {
    return HttpResponsePromise.fromPromise(this.__getRunsCodeChanges(request, requestOptions));
  }
  private async __getRunsCodeChanges(
    request: Atlantic.GetRunsCodeChangesRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunFileDiff[]>> {
    const resolvedConfig = this.getResolvedConfig(this.getRunsCodeChangesConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/code-diffs')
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
        schema: core.cast.list(runFileDiffResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunFileDiff[]>(_request);
  }

  /**
   * A link that signs a browser in to the run's preview as you. Open it within a minute.
   * @param {Atlantic.GetSignInLinkToRunsPreviewRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.PreviewAccess>} - The sign-in link.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.getSignInLinkToRunsPreview({
   *         id: "id"
   *     })
   */
  getSignInLinkToRunsPreview(
    request: Atlantic.GetSignInLinkToRunsPreviewRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.PreviewAccess> {
    return HttpResponsePromise.fromPromise(
      this.__getSignInLinkToRunsPreview(request, requestOptions),
    );
  }
  private async __getSignInLinkToRunsPreview(
    request: Atlantic.GetSignInLinkToRunsPreviewRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.PreviewAccess>> {
    const resolvedConfig = this.getResolvedConfig(
      this.getSignInLinkToRunsPreviewConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/preview-access')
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
        schema: previewAccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addQueryParam({
        key: 'return',
        value: request.return,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.PreviewAccess>(_request);
  }

  /**
   * The links that still open the preview, newest first.
   * @param {Atlantic.ListRunsPreviewShareLinksRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.PreviewShare[]>} - The open links.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.listRunsPreviewShareLinks({
   *         id: "id"
   *     })
   */
  listRunsPreviewShareLinks(
    request: Atlantic.ListRunsPreviewShareLinksRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.PreviewShare[]> {
    return HttpResponsePromise.fromPromise(
      this.__listRunsPreviewShareLinks(request, requestOptions),
    );
  }
  private async __listRunsPreviewShareLinks(
    request: Atlantic.ListRunsPreviewShareLinksRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.PreviewShare[]>> {
    const resolvedConfig = this.getResolvedConfig(
      this.listRunsPreviewShareLinksConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/preview-shares')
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
        schema: core.cast.list(previewShareResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.PreviewShare[]>(_request);
  }

  /**
   * Makes a link that opens the run's preview for someone outside the organization, without an account. By default a link works for a week and a preview has at most 20 open links; answers `400` at that limit.
   * @param {Atlantic.ShareRunsPreviewRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.PreviewShare>} - The share link.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.shareRunsPreview({
   *         id: "id"
   *     })
   */
  shareRunsPreview(
    request: Atlantic.ShareRunsPreviewRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.PreviewShare> {
    return HttpResponsePromise.fromPromise(this.__shareRunsPreview(request, requestOptions));
  }
  private async __shareRunsPreview(
    request: Atlantic.ShareRunsPreviewRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.PreviewShare>> {
    const resolvedConfig = this.getResolvedConfig(this.shareRunsPreviewConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/runs/{id}/preview-shares')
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
        schema: previewShareResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.PreviewShare>(_request);
  }

  /**
   * The link, and every browser it already signed in, stops opening the preview.
   * @param {Atlantic.RevokePreviewShareLinkRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.PreviewShareRevoked>} - The link is revoked.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.revokePreviewShareLink({
   *         id: "id",
   *         shareId: "shareId"
   *     })
   */
  revokePreviewShareLink(
    request: Atlantic.RevokePreviewShareLinkRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.PreviewShareRevoked> {
    return HttpResponsePromise.fromPromise(this.__revokePreviewShareLink(request, requestOptions));
  }
  private async __revokePreviewShareLink(
    request: Atlantic.RevokePreviewShareLinkRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.PreviewShareRevoked>> {
    const resolvedConfig = this.getResolvedConfig(
      this.revokePreviewShareLinkConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('DELETE')
      .setPath('/runs/{id}/preview-shares/{shareId}')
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
        schema: previewShareRevokedResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addPathParam({
        key: 'shareId',
        value: request.shareId,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.PreviewShareRevoked>(_request);
  }

  /**
   * Every test scenario the run planned, by repository, with its result on the last commits the run pushed, and whether all the required ones passed.
   * @param {Atlantic.GetRunsTestCoverageRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunQaCoverage>} - The coverage.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.getRunsTestCoverage({
   *         id: "id"
   *     })
   */
  getRunsTestCoverage(
    request: Atlantic.GetRunsTestCoverageRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunQaCoverage> {
    return HttpResponsePromise.fromPromise(this.__getRunsTestCoverage(request, requestOptions));
  }
  private async __getRunsTestCoverage(
    request: Atlantic.GetRunsTestCoverageRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunQaCoverage>> {
    const resolvedConfig = this.getResolvedConfig(this.getRunsTestCoverageConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/qa-coverage')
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
        schema: runQaCoverageResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunQaCoverage>(_request);
  }

  /**
   * Stores, encrypted, the account the run's browser test signs in with, for the run's first repository; later runs on that repository use it too. A run waiting for a login picks it up, and one that stopped for want of a login continues (`resumed: true`).
   * @param {Atlantic.SubmitQaLoginDto} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.QaLoginReceipt>} - The login is stored.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.ConflictError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.giveRunLoginForItsTests({
   *         id: "id",
   *         email: "email",
   *         password: "password"
   *     })
   */
  giveRunLoginForItsTests(
    request: Atlantic.SubmitQaLoginDto,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.QaLoginReceipt> {
    return HttpResponsePromise.fromPromise(this.__giveRunLoginForItsTests(request, requestOptions));
  }
  private async __giveRunLoginForItsTests(
    request: Atlantic.SubmitQaLoginDto,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.QaLoginReceipt>> {
    const resolvedConfig = this.getResolvedConfig(
      this.giveRunLoginForItsTestsConfig,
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
      .setPath('/runs/{id}/qa-login')
      .setRequestSchema(submitQaLoginDtoRequest)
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
        schema: qaLoginReceiptResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ email: request.email, password: request.password })
      .build();
    return this.client.callWithRawResponse<Atlantic.QaLoginReceipt>(_request);
  }

  /**
   * Videos of the run's browser and mobile test sessions, from its latest round of tests.
   * @param {Atlantic.ListRunsTestRecordingsRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunRecordings>} - The recordings.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.listRunsTestRecordings({
   *         id: "id"
   *     })
   */
  listRunsTestRecordings(
    request: Atlantic.ListRunsTestRecordingsRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunRecordings> {
    return HttpResponsePromise.fromPromise(this.__listRunsTestRecordings(request, requestOptions));
  }
  private async __listRunsTestRecordings(
    request: Atlantic.ListRunsTestRecordingsRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunRecordings>> {
    const resolvedConfig = this.getResolvedConfig(
      this.listRunsTestRecordingsConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/qa/recordings')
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
        schema: runRecordingsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunRecordings>(_request);
  }

  /**
   * Sends a finished run back to work on the pull request it opened: it changes the branch, boots the preview and tests it again. Leave `guidance` empty to have it address the findings already on the pull request.
   * @param {Atlantic.RequestFixesDto} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Run>} - The run, queued again.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.ConflictError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.requestFixesOnRunsPullRequest({
   *         id: "id"
   *     })
   */
  requestFixesOnRunsPullRequest(
    request: Atlantic.RequestFixesDto,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Run> {
    return HttpResponsePromise.fromPromise(
      this.__requestFixesOnRunsPullRequest(request, requestOptions),
    );
  }
  private async __requestFixesOnRunsPullRequest(
    request: Atlantic.RequestFixesDto,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Run>> {
    const resolvedConfig = this.getResolvedConfig(
      this.requestFixesOnRunsPullRequestConfig,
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
      .setPath('/runs/{id}/request-fixes')
      .setRequestSchema(requestFixesDtoRequest)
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
        schema: runResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ guidance: request.guidance })
      .build();
    return this.client.callWithRawResponse<Atlantic.Run>(_request);
  }

  /**
   * Starts a new run for the same record and repositories as a finished one. The new run starts from the beginning and is told how the earlier one went; `rerunOf` on the new run names the earlier one.
   * @param {Atlantic.RerunRunDto} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Run>} - The new run, queued.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.ConflictError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.runFinishedRunAgain({
   *         id: "id",
   *         streamId: "streamId"
   *     })
   */
  runFinishedRunAgain(
    request: Atlantic.RerunRunDto,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Run> {
    return HttpResponsePromise.fromPromise(this.__runFinishedRunAgain(request, requestOptions));
  }
  private async __runFinishedRunAgain(
    request: Atlantic.RerunRunDto,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Run>> {
    const resolvedConfig = this.getResolvedConfig(this.runFinishedRunAgainConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/runs/{id}/rerun')
      .setRequestSchema(rerunRunDtoRequest)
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
        schema: runResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ streamId: request.streamId, capability: request.capability })
      .build();
    return this.client.callWithRawResponse<Atlantic.Run>(_request);
  }

  /**
   * Every event the run has recorded so far, in order. Poll it while the run is in progress, or read it once at the end.
   * @param {Atlantic.GetRunsTimelineRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunTimelineEvent[]>} - The events.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.getRunsTimeline({
   *         id: "id"
   *     })
   */
  getRunsTimeline(
    request: Atlantic.GetRunsTimelineRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunTimelineEvent[]> {
    return HttpResponsePromise.fromPromise(this.__getRunsTimeline(request, requestOptions));
  }
  private async __getRunsTimeline(
    request: Atlantic.GetRunsTimelineRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunTimelineEvent[]>> {
    const resolvedConfig = this.getResolvedConfig(this.getRunsTimelineConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/{id}/timeline')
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
        schema: core.cast.list(runTimelineEventResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunTimelineEvent[]>(_request);
  }

  /**
   * How many runs the organization has, in all and under each outcome `GET /runs` filters by.
   * @param {Atlantic.CountRunsRequest} request
   * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.RunCounts>} - The counts.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.runs.countRuns({
   *         organizationId: "organizationId"
   *     })
   */
  countRuns(
    request: Atlantic.CountRunsRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.RunCounts> {
    return HttpResponsePromise.fromPromise(this.__countRuns(request, requestOptions));
  }
  private async __countRuns(
    request: Atlantic.CountRunsRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.RunCounts>> {
    const resolvedConfig = this.getResolvedConfig(this.countRunsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/runs/counts')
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
        schema: runCountsResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addQueryParam({
        key: 'repository',
        value: request.repository,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.RunCounts>(_request);
  }
}

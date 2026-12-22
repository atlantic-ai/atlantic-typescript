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
import { SseStream as Stream } from '../../../../http/utils/sse-stream';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { AtlanticEnvironment } from '../../../../http/environment';
import { SessionSummary, sessionSummaryResponse } from '../../../types/SessionSummary';
import { Error_ } from '../../../types/Error_';
import {
  ChangeWhoSeesSessionRequest,
  DecideFactorySessionApprovalDto,
  FinishUploadingFileRequest,
  FollowAgentsAnswerRequest,
  GetDownloadLinkForFileRequest,
  GetSessionRequest,
  GetWhoSeesSessionRequest,
  ListSessionsRequest,
  SendFactorySessionMessageDto,
  ShareSessionRequest,
  StopFactorySessionDto,
  UpdateFactorySessionDto,
  UploadImageForMessageRequest,
} from './requests';
import {
  StartFactorySessionDto,
  startFactorySessionDtoRequest,
} from '../types/StartFactorySessionDto';
import { Session, sessionResponse } from '../../../types/Session';
import { updateFactorySessionDtoRequest } from '../types/UpdateFactorySessionDto';
import { WorkAccess, workAccessResponse } from '../../../types/WorkAccess';
import {
  UpdateFactoryWorkAccessDto,
  updateFactoryWorkAccessDtoRequest,
} from '../../../types/UpdateFactoryWorkAccessDto';
import {
  ReplaceFactoryWorkGrantsDto,
  replaceFactoryWorkGrantsDtoRequest,
} from '../../../types/ReplaceFactoryWorkGrantsDto';
import { decideFactorySessionApprovalDtoRequest } from '../types/DecideFactorySessionApprovalDto';
import {
  SessionAttachmentLink,
  sessionAttachmentLinkResponse,
} from '../../../types/SessionAttachmentLink';
import { sendFactorySessionMessageDtoRequest } from '../types/SendFactorySessionMessageDto';
import { stopFactorySessionDtoRequest } from '../types/StopFactorySessionDto';
import { uploadImageForMessageRequestRequest } from '../types/UploadImageForMessageRequest';
import { SessionAttachment, sessionAttachmentResponse } from '../../../types/SessionAttachment';
import {
  BeginFactorySessionAttachmentDto,
  beginFactorySessionAttachmentDtoRequest,
} from '../types/BeginFactorySessionAttachmentDto';
import {
  SessionAttachmentUpload,
  sessionAttachmentUploadResponse,
} from '../../../types/SessionAttachmentUpload';

export declare namespace SessionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Sessions operations.
 * Provides methods to interact with Sessions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SessionsClient extends BaseService {
  protected listSessionsConfig?: Partial<BaseClientOptions>;

  protected startSessionConfig?: Partial<BaseClientOptions>;

  protected getSessionConfig?: Partial<BaseClientOptions>;

  protected changeSessionConfig?: Partial<BaseClientOptions>;

  protected getWhoSeesSessionConfig?: Partial<BaseClientOptions>;

  protected changeWhoSeesSessionConfig?: Partial<BaseClientOptions>;

  protected shareSessionConfig?: Partial<BaseClientOptions>;

  protected approveOrDeclineProposedChangeConfig?: Partial<BaseClientOptions>;

  protected getDownloadLinkForFileConfig?: Partial<BaseClientOptions>;

  protected followAgentsAnswerConfig?: Partial<BaseClientOptions>;

  protected sendMessageConfig?: Partial<BaseClientOptions>;

  protected stopAgentConfig?: Partial<BaseClientOptions>;

  protected uploadImageForMessageConfig?: Partial<BaseClientOptions>;

  protected finishUploadingFileConfig?: Partial<BaseClientOptions>;

  protected startUploadingFileConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listSessions.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListSessionsConfig(config: Partial<BaseClientOptions>): this {
    this.listSessionsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for startSession.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStartSessionConfig(config: Partial<BaseClientOptions>): this {
    this.startSessionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSession.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSessionConfig(config: Partial<BaseClientOptions>): this {
    this.getSessionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for changeSession.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setChangeSessionConfig(config: Partial<BaseClientOptions>): this {
    this.changeSessionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getWhoSeesSession.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetWhoSeesSessionConfig(config: Partial<BaseClientOptions>): this {
    this.getWhoSeesSessionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for changeWhoSeesSession.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setChangeWhoSeesSessionConfig(config: Partial<BaseClientOptions>): this {
    this.changeWhoSeesSessionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for shareSession.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareSessionConfig(config: Partial<BaseClientOptions>): this {
    this.shareSessionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for approveOrDeclineProposedChange.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setApproveOrDeclineProposedChangeConfig(config: Partial<BaseClientOptions>): this {
    this.approveOrDeclineProposedChangeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getDownloadLinkForFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDownloadLinkForFileConfig(config: Partial<BaseClientOptions>): this {
    this.getDownloadLinkForFileConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for followAgentsAnswer.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setFollowAgentsAnswerConfig(config: Partial<BaseClientOptions>): this {
    this.followAgentsAnswerConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for sendMessage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSendMessageConfig(config: Partial<BaseClientOptions>): this {
    this.sendMessageConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for stopAgent.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStopAgentConfig(config: Partial<BaseClientOptions>): this {
    this.stopAgentConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for uploadImageForMessage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUploadImageForMessageConfig(config: Partial<BaseClientOptions>): this {
    this.uploadImageForMessageConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for finishUploadingFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setFinishUploadingFileConfig(config: Partial<BaseClientOptions>): this {
    this.finishUploadingFileConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for startUploadingFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStartUploadingFileConfig(config: Partial<BaseClientOptions>): this {
    this.startUploadingFileConfig = config;
    return this;
  }

  /**
   * The organization’s sessions, most recent activity first, without their threads. To read the next page, pass the `id` of the last session you have as `cursor`; a page shorter than `limit` is the last.
   * @param {Atlantic.ListSessionsRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.SessionSummary[]>} - One page of sessions.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.listSessions({
   *         organizationId: "organizationId"
   *     })
   */
  listSessions(
    request: Atlantic.ListSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.SessionSummary[]> {
    return HttpResponsePromise.fromPromise(this.__listSessions(request, requestOptions));
  }
  private async __listSessions(
    request: Atlantic.ListSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.SessionSummary[]>> {
    const resolvedConfig = this.getResolvedConfig(this.listSessionsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/sessions')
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
        schema: core.cast.list(sessionSummaryResponse),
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
      .build();
    return this.client.callWithRawResponse<Atlantic.SessionSummary[]>(_request);
  }

  /**
 * Starts a conversation with the agent and sends its first message; the agent starts answering at once. The agent reads the organization’s settings, sources, runs and code, and when asked starts runs, asks for fixes on pull requests or turns watching on. With `autonomy: ask` (the default) each such change waits for a member’s approval (`POST /sessions/{id}/approvals/{eventId}`); with `auto` it is made at once.
Follow the answer with `GET /sessions/{id}/live`, or read `GET /sessions/{id}` until `working` is false. Refused when a repository is not among the organization’s, or when the organization’s plan allows no more work.
 * @param {Atlantic.StartFactorySessionDto} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<Atlantic.Session>} - The session, with the first message in its thread. `working` is true while the agent answers.
 *
 * @throws {@link Atlantic.BadRequestError}
 * @throws {@link Atlantic.UnauthorizedError}
 * @throws {@link Atlantic.TooManyRequestsError}
 * @throws {@link errors.AtlanticError}
 * @throws {@link errors.AtlanticTimeoutError}
 *
 * @example
 *     await client.sessions.startSession({
 *         organizationId: "organizationId",
 *         prompt: "prompt"
 *     })
 */
  startSession(
    request: Atlantic.StartFactorySessionDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Session> {
    return HttpResponsePromise.fromPromise(this.__startSession(request, requestOptions));
  }
  private async __startSession(
    request: Atlantic.StartFactorySessionDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Session>> {
    const resolvedConfig = this.getResolvedConfig(this.startSessionConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/sessions')
      .setRequestSchema(startFactorySessionDtoRequest)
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
        schema: sessionResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.Session>(_request);
  }

  /**
   * The session with its whole thread, the runs it started or acted on, and the pull requests it opened.
   * @param {Atlantic.GetSessionRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Session>} - The session.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.getSession({
   *         id: "id"
   *     })
   */
  getSession(
    request: Atlantic.GetSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Session> {
    return HttpResponsePromise.fromPromise(this.__getSession(request, requestOptions));
  }
  private async __getSession(
    request: Atlantic.GetSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Session>> {
    const resolvedConfig = this.getResolvedConfig(this.getSessionConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/sessions/{id}')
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
        schema: sessionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.Session>(_request);
  }

  /**
   * Changes the session’s `autonomy`, its `capability`, or the repositories its runs may change. Fields left out stay as they are; an empty `targetRepos` goes back to the organization’s own selection. `addRepos` and `removeRepos` change the list as it is now, keeping what another member changed meanwhile. Refused when a repository is not among the organization’s.
   * @param {Atlantic.UpdateFactorySessionDto} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Session>} - The session as it is now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.changeSession({
   *         id: "id"
   *     })
   */
  changeSession(
    request: Atlantic.UpdateFactorySessionDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Session> {
    return HttpResponsePromise.fromPromise(this.__changeSession(request, requestOptions));
  }
  private async __changeSession(
    request: Atlantic.UpdateFactorySessionDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Session>> {
    const resolvedConfig = this.getResolvedConfig(this.changeSessionConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/sessions/{id}')
      .setRequestSchema(updateFactorySessionDtoRequest)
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
        schema: sessionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        targetRepos: request.targetRepos,
        capability: request.capability,
        autonomy: request.autonomy,
        addRepos: request.addRepos,
        removeRepos: request.removeRepos,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.Session>(_request);
  }

  /**
   * The session’s visibility, what the organization may do with it, and every member and group it is shared with.
   * @param {Atlantic.GetWhoSeesSessionRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WorkAccess>} - Who sees the session.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.getWhoSeesSession({
   *         id: "id"
   *     })
   */
  getWhoSeesSession(
    request: Atlantic.GetWhoSeesSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WorkAccess> {
    return HttpResponsePromise.fromPromise(this.__getWhoSeesSession(request, requestOptions));
  }
  private async __getWhoSeesSession(
    request: Atlantic.GetWhoSeesSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WorkAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.getWhoSeesSessionConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/sessions/{id}/access')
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
   * Changes the session’s `visibility` or `orgAccess`; fields left out stay as they are. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.
   * @param {Atlantic.ChangeWhoSeesSessionRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WorkAccess>} - Who sees the session now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.changeWhoSeesSession({
   *         id: "id",
   *         body: {}
   *     })
   */
  changeWhoSeesSession(
    request: Atlantic.ChangeWhoSeesSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WorkAccess> {
    return HttpResponsePromise.fromPromise(this.__changeWhoSeesSession(request, requestOptions));
  }
  private async __changeWhoSeesSession(
    request: Atlantic.ChangeWhoSeesSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WorkAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.changeWhoSeesSessionConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/sessions/{id}/access')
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
   * Replaces every member and group the session is shared with. Each must belong to the organization. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.
   * @param {Atlantic.ShareSessionRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.WorkAccess>} - Who sees the session now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.shareSession({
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
  shareSession(
    request: Atlantic.ShareSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.WorkAccess> {
    return HttpResponsePromise.fromPromise(this.__shareSession(request, requestOptions));
  }
  private async __shareSession(
    request: Atlantic.ShareSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.WorkAccess>> {
    const resolvedConfig = this.getResolvedConfig(this.shareSessionConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PUT')
      .setPath('/sessions/{id}/access/grants')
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
   * Decides an `approval` entry the agent added under `autonomy: ask`. `approve` makes the change at once, as the member the key acts for, and records what it did in the entry’s `output` (or `status: failed` and why); `decline` leaves it undone. Once no other change waits for a decision, the agent carries on; decided while it answers, it reads the decision after that answer. Refused with `409` when the change was already decided, and with `403` on an MCP command’s card decided by anyone but the member who ran the command.
   * @param {Atlantic.DecideFactorySessionApprovalDto} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Session>} - The session as it is now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.approveOrDeclineProposedChange({
   *         id: "id",
   *         eventId: "eventId",
   *         decision: "approve"
   *     })
   */
  approveOrDeclineProposedChange(
    request: Atlantic.DecideFactorySessionApprovalDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Session> {
    return HttpResponsePromise.fromPromise(
      this.__approveOrDeclineProposedChange(request, requestOptions),
    );
  }
  private async __approveOrDeclineProposedChange(
    request: Atlantic.DecideFactorySessionApprovalDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Session>> {
    const resolvedConfig = this.getResolvedConfig(
      this.approveOrDeclineProposedChangeConfig,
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
      .setPath('/sessions/{id}/approvals/{eventId}')
      .setRequestSchema(decideFactorySessionApprovalDtoRequest)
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
        schema: sessionResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addPathParam({
        key: 'eventId',
        value: request.eventId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ decision: request.decision })
      .build();
    return this.client.callWithRawResponse<Atlantic.Session>(_request);
  }

  /**
   * A link that downloads one file a message of this session carries. It works for a few minutes; ask again for a new one.
   * @param {Atlantic.GetDownloadLinkForFileRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.SessionAttachmentLink>} - The download link.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.getDownloadLinkForFile({
   *         id: "id",
   *         attachmentId: "attachmentId"
   *     })
   */
  getDownloadLinkForFile(
    request: Atlantic.GetDownloadLinkForFileRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.SessionAttachmentLink> {
    return HttpResponsePromise.fromPromise(this.__getDownloadLinkForFile(request, requestOptions));
  }
  private async __getDownloadLinkForFile(
    request: Atlantic.GetDownloadLinkForFileRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.SessionAttachmentLink>> {
    const resolvedConfig = this.getResolvedConfig(
      this.getDownloadLinkForFileConfig,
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
      .setPath('/sessions/{id}/attachments/{attachmentId}/link')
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
        schema: sessionAttachmentLinkResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addPathParam({
        key: 'attachmentId',
        value: request.attachmentId,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.SessionAttachmentLink>(_request);
  }

  /**
 * Streams the agent’s answer as it is written, as server-sent events. Each event is named by its type, and its `data` is JSON carrying the same `type`:
- `draft` (`text`): the current step’s text so far, sent first when you join mid-answer.
- `text` (`offset`, `text`): more text; `offset` is where it starts in the current step’s text.
- `step`: the step’s text is in the thread now (`GET /sessions/{id}`); the next text starts a new step.
- `reset`: drop the current step’s text; it is written again.
- `end`: the answer is finished.

Comment lines (`: heartbeat`) keep the connection open. The stream closes after `end`, at once when the agent is not answering, and after a time limit; then read the session for the result.
 * @param {FollowAgentsAnswerRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<Stream<string>>} - Server-sent events until the answer ends.
 *
 * @throws {@link Atlantic.BadRequestError}
 * @throws {@link Atlantic.UnauthorizedError}
 * @throws {@link Atlantic.NotFoundError}
 * @throws {@link Atlantic.TooManyRequestsError}
 * @throws {@link errors.AtlanticError}
 * @throws {@link errors.AtlanticTimeoutError}
 *
 * @example
 *     await client.sessions.followAgentsAnswer({
 *         id: "id"
 *     })
 */
  public followAgentsAnswer(
    request: FollowAgentsAnswerRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Stream<string>> {
    return HttpResponsePromise.fromPromise(this.__followAgentsAnswer(request, requestOptions));
  }
  private async __followAgentsAnswer(
    request: FollowAgentsAnswerRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<string>>> {
    const resolvedConfig = this.getResolvedConfig(this.followAgentsAnswerConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/sessions/{id}/live')
      .setRequestSchema(core.cast.identity<unknown>())
      .setEventShape({ type: 'sse', rawText: true })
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
        schema: core.cast.identity<string>(),
        contentType: ContentType.EventStream,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Accept', value: 'text/event-stream' })
      .build();
    return this.client.openStream<string>(_request);
  }

  /**
   * Adds a message to the thread; the agent starts answering it at once. Follow the answer with `GET /sessions/{id}/live`. Sent while the agent is answering, the message waits in the thread with `status: queued` and the agent answers it as soon as the current answer ends. Refused when the organization’s plan allows no more work.
   * @param {Atlantic.SendFactorySessionMessageDto} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Session>} - The session, with the message in its thread. `working` is true while the agent answers.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.sendMessage({
   *         id: "id",
   *         body: "body"
   *     })
   */
  sendMessage(
    request: Atlantic.SendFactorySessionMessageDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Session> {
    return HttpResponsePromise.fromPromise(this.__sendMessage(request, requestOptions));
  }
  private async __sendMessage(
    request: Atlantic.SendFactorySessionMessageDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Session>> {
    const resolvedConfig = this.getResolvedConfig(this.sendMessageConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/sessions/{id}/messages')
      .setRequestSchema(sendFactorySessionMessageDtoRequest)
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
        schema: sessionResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ body: request.body, attachmentIds: request.attachmentIds })
      .build();
    return this.client.callWithRawResponse<Atlantic.Session>(_request);
  }

  /**
   * Stops the answer the agent is writing; a notice in the thread says who stopped it. Messages that waited for it stay in the thread, read with the next message. Does nothing when the agent is not answering. Pass the `turnId` you read: when that answer has ended and a newer one is running, nothing is stopped and the request is refused with `409`. Runs the session started keep going.
   * @param {Atlantic.StopFactorySessionDto} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Session>} - The session as it is now.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.stopAgent({
   *         id: "id"
   *     })
   */
  stopAgent(
    request: Atlantic.StopFactorySessionDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Session> {
    return HttpResponsePromise.fromPromise(this.__stopAgent(request, requestOptions));
  }
  private async __stopAgent(
    request: Atlantic.StopFactorySessionDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Session>> {
    const resolvedConfig = this.getResolvedConfig(this.stopAgentConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/sessions/{id}/stop')
      .setRequestSchema(stopFactorySessionDtoRequest)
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
        schema: sessionResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ turnId: request.turnId })
      .build();
    return this.client.callWithRawResponse<Atlantic.Session>(_request);
  }

  /**
   * Uploads one PNG, JPEG, WebP or GIF image of up to 3.75 MB, as the `file` field of a multipart form. Send its `id` in the `attachmentIds` of the message it goes with. What the image is is read from its bytes, whatever the request says. For any other file, or a larger one, use `POST /sessions/attachments/uploads`. Refused while you have too many files uploaded and not yet sent.
   * @param {Atlantic.UploadImageForMessageRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.SessionAttachment>} - The image, ready to send with a message.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.uploadImageForMessage({
   *         organizationId: "organizationId",
   *         file: fs.createReadStream("/path/to/your/file")
   *     })
   */
  uploadImageForMessage(
    request: Atlantic.UploadImageForMessageRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.SessionAttachment> {
    return HttpResponsePromise.fromPromise(this.__uploadImageForMessage(request, requestOptions));
  }
  private async __uploadImageForMessage(
    request: Atlantic.UploadImageForMessageRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.SessionAttachment>> {
    const resolvedConfig = this.getResolvedConfig(this.uploadImageForMessageConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/sessions/attachments')
      .setRequestSchema(uploadImageForMessageRequestRequest)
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
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: sessionAttachmentResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .addBody({ file: request.file })
      .build();
    return this.client.callWithRawResponse<Atlantic.SessionAttachment>(_request);
  }

  /**
   * Records a file whose bytes were put with the grant from `POST /sessions/attachments/uploads`: its size and type are read from what was stored. Refused when no bytes arrived; start the upload again. Calling it again for a completed file returns the same file.
   * @param {Atlantic.FinishUploadingFileRequest} request
   * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.SessionAttachment>} - The file, ready to send with a message.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.sessions.finishUploadingFile({
   *         attachmentId: "attachmentId",
   *         organizationId: "organizationId"
   *     })
   */
  finishUploadingFile(
    request: Atlantic.FinishUploadingFileRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.SessionAttachment> {
    return HttpResponsePromise.fromPromise(this.__finishUploadingFile(request, requestOptions));
  }
  private async __finishUploadingFile(
    request: Atlantic.FinishUploadingFileRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.SessionAttachment>> {
    const resolvedConfig = this.getResolvedConfig(this.finishUploadingFileConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/sessions/attachments/{attachmentId}/complete')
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
        schema: sessionAttachmentResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'attachmentId',
        value: request.attachmentId,
      })
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.SessionAttachment>(_request);
  }

  /**
 * A file of any type, up to 512 MB, is uploaded in three steps:
1. Call this with the file’s name and exact size. You get the file’s `id` and an `upload` grant.
2. `PUT` the bytes to `upload.url` with every header in `upload.headers`, within a few minutes. The bytes go straight to storage, not through this API.
3. Call `POST /sessions/attachments/{attachmentId}/complete`.

Then send the `id` in the `attachmentIds` of a message. A file that is never sent is deleted after a while. Refused while you have too many files uploaded and not yet sent.
 * @param {Atlantic.BeginFactorySessionAttachmentDto} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<Atlantic.SessionAttachmentUpload>} - The file, at 0 bytes, and where to put its bytes.
 *
 * @throws {@link Atlantic.BadRequestError}
 * @throws {@link Atlantic.UnauthorizedError}
 * @throws {@link Atlantic.TooManyRequestsError}
 * @throws {@link errors.AtlanticError}
 * @throws {@link errors.AtlanticTimeoutError}
 *
 * @example
 *     await client.sessions.startUploadingFile({
 *         organizationId: "organizationId",
 *         name: "name",
 *         bytes: 1
 *     })
 */
  startUploadingFile(
    request: Atlantic.BeginFactorySessionAttachmentDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.SessionAttachmentUpload> {
    return HttpResponsePromise.fromPromise(this.__startUploadingFile(request, requestOptions));
  }
  private async __startUploadingFile(
    request: Atlantic.BeginFactorySessionAttachmentDto,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.SessionAttachmentUpload>> {
    const resolvedConfig = this.getResolvedConfig(this.startUploadingFileConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/sessions/attachments/uploads')
      .setRequestSchema(beginFactorySessionAttachmentDtoRequest)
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
        schema: sessionAttachmentUploadResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.SessionAttachmentUpload>(_request);
  }
}

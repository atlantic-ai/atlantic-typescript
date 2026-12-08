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
import { Skill, skillResponse } from '../../../types/Skill';
import { Error_ } from '../../../types/Error_';
import {
  AddVersionToSkillRequest,
  FactorySkillInstallationDto,
  FactorySkillOrganizationDto,
  GetSkillRequest,
  ListSkillsRequest,
} from './requests';
import {
  FactorySkillContentDto,
  factorySkillContentDtoRequest,
} from '../../../types/FactorySkillContentDto';
import { factorySkillOrganizationDtoRequest } from '../types/FactorySkillOrganizationDto';
import { factorySkillInstallationDtoRequest } from '../types/FactorySkillInstallationDto';
import {
  FactorySkillImportDto,
  factorySkillImportDtoRequest,
} from '../types/FactorySkillImportDto';

export declare namespace SkillsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Skills operations.
 * Provides methods to interact with Skills-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SkillsClient extends BaseService {
  protected listSkillsConfig?: Partial<BaseClientOptions>;

  protected createSkillConfig?: Partial<BaseClientOptions>;

  protected getSkillConfig?: Partial<BaseClientOptions>;

  protected installSkillConfig?: Partial<BaseClientOptions>;

  protected enableOrPauseInstalledSkillConfig?: Partial<BaseClientOptions>;

  protected addVersionToSkillConfig?: Partial<BaseClientOptions>;

  protected importSkillMdFileConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listSkills.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListSkillsConfig(config: Partial<BaseClientOptions>): this {
    this.listSkillsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createSkill.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateSkillConfig(config: Partial<BaseClientOptions>): this {
    this.createSkillConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSkill.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSkillConfig(config: Partial<BaseClientOptions>): this {
    this.getSkillConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for installSkill.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setInstallSkillConfig(config: Partial<BaseClientOptions>): this {
    this.installSkillConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for enableOrPauseInstalledSkill.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setEnableOrPauseInstalledSkillConfig(config: Partial<BaseClientOptions>): this {
    this.enableOrPauseInstalledSkillConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for addVersionToSkill.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAddVersionToSkillConfig(config: Partial<BaseClientOptions>): this {
    this.addVersionToSkillConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for importSkillMdFile.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setImportSkillMdFileConfig(config: Partial<BaseClientOptions>): this {
    this.importSkillMdFileConfig = config;
    return this;
  }

  /**
   * Every skill the organization owns, and every skill published to the marketplace, newest first. `installation` says whether a skill is installed in this organization and enabled.
   * @param {Atlantic.ListSkillsRequest} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill[]>} - The skills.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.listSkills({
   *         organizationId: "organizationId"
   *     })
   */
  listSkills(
    request: Atlantic.ListSkillsRequest,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill[]> {
    return HttpResponsePromise.fromPromise(this.__listSkills(request, requestOptions));
  }
  private async __listSkills(
    request: Atlantic.ListSkillsRequest,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill[]>> {
    const resolvedConfig = this.getResolvedConfig(this.listSkillsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/skills')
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
        schema: core.cast.list(skillResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.Skill[]>(_request);
  }

  /**
   * Creates a private skill from SKILL.md-style content: optional YAML frontmatter (`name`, `description`, `category`, `tags`, `requirements`, `sources`) followed by the instructions. Fields sent in the body win over the frontmatter, and a name is required from one or the other. The skill starts with version 1 as a draft and is installed and enabled in the organization.
   * @param {Atlantic.FactorySkillContentDto} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill>} - The new skill.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.createSkill({
   *         content: "content",
   *         organizationId: "organizationId"
   *     })
   */
  createSkill(
    request: Atlantic.FactorySkillContentDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill> {
    return HttpResponsePromise.fromPromise(this.__createSkill(request, requestOptions));
  }
  private async __createSkill(
    request: Atlantic.FactorySkillContentDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill>> {
    const resolvedConfig = this.getResolvedConfig(this.createSkillConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/skills')
      .setRequestSchema(factorySkillContentDtoRequest)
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
        schema: skillResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.Skill>(_request);
  }

  /**
   * A skill the organization owns, or one published to the marketplace, with its versions.
   * @param {Atlantic.GetSkillRequest} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill>} - The skill.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.getSkill({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  getSkill(
    request: Atlantic.GetSkillRequest,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill> {
    return HttpResponsePromise.fromPromise(this.__getSkill(request, requestOptions));
  }
  private async __getSkill(
    request: Atlantic.GetSkillRequest,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill>> {
    const resolvedConfig = this.getResolvedConfig(this.getSkillConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/skills/{id}')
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
        schema: skillResponse,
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
    return this.client.callWithRawResponse<Atlantic.Skill>(_request);
  }

  /**
   * Installs a marketplace skill, or one of the organization’s own, in the organization and enables it. Installing starts no work: the agent uses an enabled skill when the work calls for it. A skill that is already installed is enabled again.
   * @param {Atlantic.FactorySkillOrganizationDto} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill>} - The installed skill.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.installSkill({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  installSkill(
    request: Atlantic.FactorySkillOrganizationDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill> {
    return HttpResponsePromise.fromPromise(this.__installSkill(request, requestOptions));
  }
  private async __installSkill(
    request: Atlantic.FactorySkillOrganizationDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill>> {
    const resolvedConfig = this.getResolvedConfig(this.installSkillConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/skills/{id}/install')
      .setRequestSchema(factorySkillOrganizationDtoRequest)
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
        schema: skillResponse,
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
    return this.client.callWithRawResponse<Atlantic.Skill>(_request);
  }

  /**
   * A paused skill stays installed but the agent does not use it until it is enabled again.
   * @param {Atlantic.FactorySkillInstallationDto} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill>} - The skill.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.enableOrPauseInstalledSkill({
   *         id: "id",
   *         organizationId: "organizationId",
   *         enabled: true
   *     })
   */
  enableOrPauseInstalledSkill(
    request: Atlantic.FactorySkillInstallationDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill> {
    return HttpResponsePromise.fromPromise(
      this.__enableOrPauseInstalledSkill(request, requestOptions),
    );
  }
  private async __enableOrPauseInstalledSkill(
    request: Atlantic.FactorySkillInstallationDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill>> {
    const resolvedConfig = this.getResolvedConfig(
      this.enableOrPauseInstalledSkillConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/skills/{id}/installation')
      .setRequestSchema(factorySkillInstallationDtoRequest)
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
        schema: skillResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ organizationId: request.organizationId, enabled: request.enabled })
      .build();
    return this.client.callWithRawResponse<Atlantic.Skill>(_request);
  }

  /**
   * Adds the next version of a skill the organization owns, as a draft. Versions never change once written: to revise a skill, add a version. Anything the body and frontmatter leave out is carried over from the previous version. Your organization’s work uses the newest version right away; other organizations keep using the newest version published to the marketplace.
   * @param {Atlantic.AddVersionToSkillRequest} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill>} - The skill, with the new version.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.addVersionToSkill({
   *         id: "id",
   *         body: {
   *             content: "content",
   *             organizationId: "organizationId"
   *         }
   *     })
   */
  addVersionToSkill(
    request: Atlantic.AddVersionToSkillRequest,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill> {
    return HttpResponsePromise.fromPromise(this.__addVersionToSkill(request, requestOptions));
  }
  private async __addVersionToSkill(
    request: Atlantic.AddVersionToSkillRequest,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill>> {
    const resolvedConfig = this.getResolvedConfig(this.addVersionToSkillConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/skills/{id}/versions')
      .setRequestSchema(factorySkillContentDtoRequest)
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
        schema: skillResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 404, 429])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request.body)
      .build();
    return this.client.callWithRawResponse<Atlantic.Skill>(_request);
  }

  /**
   * Same as creating a skill, with the file sent as `markdown`. Skills are text only: nothing in the file is run, and a skill never grants the agent a tool or a permission.
   * @param {Atlantic.FactorySkillImportDto} request
   * @param {SkillsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Skill>} - The new skill.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.skills.importSkillMdFile({
   *         organizationId: "organizationId"
   *     })
   */
  importSkillMdFile(
    request: Atlantic.FactorySkillImportDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Skill> {
    return HttpResponsePromise.fromPromise(this.__importSkillMdFile(request, requestOptions));
  }
  private async __importSkillMdFile(
    request: Atlantic.FactorySkillImportDto,
    requestOptions?: SkillsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Skill>> {
    const resolvedConfig = this.getResolvedConfig(this.importSkillMdFileConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/skills/import')
      .setRequestSchema(factorySkillImportDtoRequest)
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
        schema: skillResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.Skill>(_request);
  }
}

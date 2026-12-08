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
import { Rule, ruleResponse } from '../../../types/Rule';
import { Error_ } from '../../../types/Error_';
import { DeleteRuleRequest, ListRulesRequest, UpdateFactoryRuleDto } from './requests';
import { CreateFactoryRuleDto, createFactoryRuleDtoRequest } from '../types/CreateFactoryRuleDto';
import { updateFactoryRuleDtoRequest } from '../types/UpdateFactoryRuleDto';
import { DeletedRule, deletedRuleResponse } from '../../../types/DeletedRule';

export declare namespace RulesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Rules operations.
 * Provides methods to interact with Rules-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RulesClient extends BaseService {
  protected listRulesConfig?: Partial<BaseClientOptions>;

  protected createRuleConfig?: Partial<BaseClientOptions>;

  protected updateRuleConfig?: Partial<BaseClientOptions>;

  protected deleteRuleConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listRules.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListRulesConfig(config: Partial<BaseClientOptions>): this {
    this.listRulesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createRule.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateRuleConfig(config: Partial<BaseClientOptions>): this {
    this.createRuleConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for updateRule.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateRuleConfig(config: Partial<BaseClientOptions>): this {
    this.updateRuleConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deleteRule.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteRuleConfig(config: Partial<BaseClientOptions>): this {
    this.deleteRuleConfig = config;
    return this;
  }

  /**
   *
   * @param {Atlantic.ListRulesRequest} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Rule[]>} - The organization's rules, oldest first.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.rules.listRules({
   *         organizationId: "organizationId"
   *     })
   */
  listRules(
    request: Atlantic.ListRulesRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Rule[]> {
    return HttpResponsePromise.fromPromise(this.__listRules(request, requestOptions));
  }
  private async __listRules(
    request: Atlantic.ListRulesRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Rule[]>> {
    const resolvedConfig = this.getResolvedConfig(this.listRulesConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/rules')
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
        schema: core.cast.list(ruleResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addQueryParam({
        key: 'organizationId',
        value: request.organizationId,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.Rule[]>(_request);
  }

  /**
   * A rule changes what the runs its conditions match do: it gives them instructions, merges their pull requests once checks pass (`autoMerge`), or sets the tier they start at (`capability`). It must do at least one of these. An auto-merge rule must name at least one source, label or repository, and needs an owner or admin. Repositories must be ones the organization works on.
   * @param {Atlantic.CreateFactoryRuleDto} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Rule>} - The new rule.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.rules.createRule({
   *         name: "name",
   *         organizationId: "organizationId"
   *     })
   */
  createRule(
    request: Atlantic.CreateFactoryRuleDto,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Rule> {
    return HttpResponsePromise.fromPromise(this.__createRule(request, requestOptions));
  }
  private async __createRule(
    request: Atlantic.CreateFactoryRuleDto,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Rule>> {
    const resolvedConfig = this.getResolvedConfig(this.createRuleConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/rules')
      .setRequestSchema(createFactoryRuleDtoRequest)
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
        schema: ruleResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Atlantic.Rule>(_request);
  }

  /**
   * Fields you leave out keep their value; `conditions` and `requiredChecks`, when sent, replace the whole value. Changing an auto-merge rule, or turning auto-merge on, needs an owner or admin.
   * @param {Atlantic.UpdateFactoryRuleDto} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Rule>} - The updated rule.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.rules.updateRule({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  updateRule(
    request: Atlantic.UpdateFactoryRuleDto,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Rule> {
    return HttpResponsePromise.fromPromise(this.__updateRule(request, requestOptions));
  }
  private async __updateRule(
    request: Atlantic.UpdateFactoryRuleDto,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Rule>> {
    const resolvedConfig = this.getResolvedConfig(this.updateRuleConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/rules/{id}')
      .setRequestSchema(updateFactoryRuleDtoRequest)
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
        schema: ruleResponse,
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
        organizationId: request.organizationId,
        name: request.name,
        enabled: request.enabled,
        conditions: request.conditions,
        instructions: request.instructions,
        autoMerge: request.autoMerge,
        requiredChecks: request.requiredChecks,
        capability: request.capability,
      })
      .build();
    return this.client.callWithRawResponse<Atlantic.Rule>(_request);
  }

  /**
   * Runs that already started keep its instructions and tier; it no longer merges their pull requests. Deleting an auto-merge rule needs an owner or admin.
   * @param {Atlantic.DeleteRuleRequest} request
   * @param {RulesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.DeletedRule>} - The rule that was deleted.
   *
   * @throws {@link Atlantic.BadRequestError}
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.NotFoundError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.rules.deleteRule({
   *         id: "id",
   *         organizationId: "organizationId"
   *     })
   */
  deleteRule(
    request: Atlantic.DeleteRuleRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.DeletedRule> {
    return HttpResponsePromise.fromPromise(this.__deleteRule(request, requestOptions));
  }
  private async __deleteRule(
    request: Atlantic.DeleteRuleRequest,
    requestOptions?: RulesClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.DeletedRule>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteRuleConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('DELETE')
      .setPath('/rules/{id}')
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
        schema: deletedRuleResponse,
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
    return this.client.callWithRawResponse<Atlantic.DeletedRule>(_request);
  }
}

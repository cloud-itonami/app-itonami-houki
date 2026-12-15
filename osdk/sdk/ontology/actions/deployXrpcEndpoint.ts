import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployXrpcEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleId: {
      displayName: 'BundleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compilationStatus: {
      displayName: 'CompilationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointId: {
      displayName: 'EndpointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handlerFunction: {
      displayName: 'HandlerFunction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routePath: {
      displayName: 'RoutePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deploys or updates a Cloudflare Worker endpoint mapping an XRPC route to a kotoba slice function.
   */
  export interface Params {
    readonly bundleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compilationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerFunction: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed: ActionParam.PrimitiveType<'boolean'>;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys or updates a Cloudflare Worker endpoint mapping an XRPC route to a kotoba slice function.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployXrpcEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployXrpcEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys or updates a Cloudflare Worker endpoint mapping an XRPC route to a kotoba slice function.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bundleId]
 * @param {ActionParam.PrimitiveType<"string">} [compilationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handlerFunction
 * @param {ActionParam.PrimitiveType<"boolean">} isDeployed
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"string">} routePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployXrpcEndpoint extends ActionDefinition<deployXrpcEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployXrpcEndpoint';
    description: 'Deploys or updates a Cloudflare Worker endpoint mapping an XRPC route to a kotoba slice function.';
    displayName: 'Deploy XRPC Endpoint';
    modifiedEntities: {
      XrpcEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: deployXrpcEndpoint.ParamsDefinition;
    rid: 'ri.action.deploy-xrpc-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-xrpc-endpoint';

    signatures: deployXrpcEndpoint.Signatures;
  };
  apiName: 'deployXrpcEndpoint';
  type: 'action';
  unsanitizedApiName: 'deploy-xrpc-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployXrpcEndpoint: deployXrpcEndpoint = {
  apiName: 'deployXrpcEndpoint',
  type: 'action',
  unsanitizedApiName: 'deploy-xrpc-endpoint',
  osdkMetadata: $osdkMetadata,
};

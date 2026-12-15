import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishRuleBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleId: {
      displayName: 'BundleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleName: {
      displayName: 'BundleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleVersion: {
      displayName: 'BundleVersion';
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
      nullable: true;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ruleCount: {
      displayName: 'RuleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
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
   * Publishes a grouped collection of compliance rules for consumption by downstream actors.
   */
  export interface Params {
    readonly bundleId: ActionParam.PrimitiveType<'string'>;

    readonly bundleName: ActionParam.PrimitiveType<'string'>;

    readonly bundleVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ruleCount: ActionParam.PrimitiveType<'integer'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a grouped collection of compliance rules for consumption by downstream actors.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishRuleBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishRuleBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a grouped collection of compliance rules for consumption by downstream actors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bundleId
 * @param {ActionParam.PrimitiveType<"string">} bundleName
 * @param {ActionParam.PrimitiveType<"string">} [bundleVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [endpointId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"integer">} ruleCount
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRuleBundle extends ActionDefinition<publishRuleBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRuleBundle';
    description: 'Publishes a grouped collection of compliance rules for consumption by downstream actors.';
    displayName: 'Publish Rule Bundle';
    modifiedEntities: {
      RuleBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: publishRuleBundle.ParamsDefinition;
    rid: 'ri.action.publish-rule-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-rule-bundle';

    signatures: publishRuleBundle.Signatures;
  };
  apiName: 'publishRuleBundle';
  type: 'action';
  unsanitizedApiName: 'publish-rule-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishRuleBundle: publishRuleBundle = {
  apiName: 'publishRuleBundle',
  type: 'action',
  unsanitizedApiName: 'publish-rule-bundle',
  osdkMetadata: $osdkMetadata,
};

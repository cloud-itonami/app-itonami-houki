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
    bundleDigest: {
      displayName: 'BundleDigest';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ruleCount: {
      displayName: 'RuleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Groups compliance rules into a versioned bundle and publishes it for downstream consumption.
   */
  export interface Params {
    readonly bundleDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly bundleName: ActionParam.PrimitiveType<'string'>;

    readonly bundleVersion: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ruleCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Groups compliance rules into a versioned bundle and publishes it for downstream consumption.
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
 * Groups compliance rules into a versioned bundle and publishes it for downstream consumption.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bundleDigest]
 * @param {ActionParam.PrimitiveType<"string">} bundleName
 * @param {ActionParam.PrimitiveType<"string">} bundleVersion
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} ruleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRuleBundle extends ActionDefinition<publishRuleBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRuleBundle';
    description: 'Groups compliance rules into a versioned bundle and publishes it for downstream consumption.';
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

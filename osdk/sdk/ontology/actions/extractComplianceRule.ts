import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractComplianceRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnforceable: {
      displayName: 'IsEnforceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleText: {
      displayName: 'RuleText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceDocumentId: {
      displayName: 'SourceDocumentId';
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
   * Extracts a discrete compliance rule from a registered legal document and stores it as a record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleText: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly sourceDocumentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extracts a discrete compliance rule from a registered legal document and stores it as a record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractComplianceRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractComplianceRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extracts a discrete compliance rule from a registered legal document and stores it as a record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforceable]
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleText
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"string">} sourceDocumentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractComplianceRule extends ActionDefinition<extractComplianceRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractComplianceRule';
    description: 'Extracts a discrete compliance rule from a registered legal document and stores it as a record.';
    displayName: 'Extract Compliance Rule';
    modifiedEntities: {
      ComplianceRule: {
        created: true;
        modified: false;
      };
    };
    parameters: extractComplianceRule.ParamsDefinition;
    rid: 'ri.action.extract-compliance-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-compliance-rule';

    signatures: extractComplianceRule.Signatures;
  };
  apiName: 'extractComplianceRule';
  type: 'action';
  unsanitizedApiName: 'extract-compliance-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractComplianceRule: extractComplianceRule = {
  apiName: 'extractComplianceRule',
  type: 'action',
  unsanitizedApiName: 'extract-compliance-rule',
  osdkMetadata: $osdkMetadata,
};

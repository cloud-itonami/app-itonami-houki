import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceRule } from './ComplianceRule.js';
import type { XrpcEndpoint } from './XrpcEndpoint.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RuleBundle {
  export type PropertyKeys =
    | 'bundleId'
    | 'bundleName'
    | 'bundleVersion'
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'publishedAt'
    | 'ruleCount'
    | 'ruleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly memberRules: $SingleLinkAccessor<ComplianceRule>;
    readonly servingEndpoint: $SingleLinkAccessor<XrpcEndpoint>;
    readonly servingEndpoints: XrpcEndpoint.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BundleId'
     */
    readonly bundleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BundleName'
     */
    readonly bundleName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BundleVersion'
     */
    readonly bundleVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointId'
     */
    readonly endpointId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleCount'
     */
    readonly ruleCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RuleBundle, RuleBundle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RuleBundle.Props = keyof RuleBundle.Props,
  > = $Osdk.Instance<RuleBundle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RuleBundle.Props = keyof RuleBundle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RuleBundle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RuleBundle';
  primaryKeyApiName: 'bundleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RuleBundle.ObjectSet;
    props: RuleBundle.Props;
    linksType: RuleBundle.Links;
    strictProps: RuleBundle.StrictProps;
    requiredProps: 'bundleId';
    apiName: 'RuleBundle';
    description: 'A grouped collection of compliance rules packaged for consumption by downstream actors in the authority chain.';
    displayName: 'Rule Bundle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      memberRules: $ObjectMetadata.Link<ComplianceRule, false>;
      servingEndpoint: $ObjectMetadata.Link<XrpcEndpoint, false>;
      servingEndpoints: $ObjectMetadata.Link<XrpcEndpoint, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bundleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BundleId'
       */
      bundleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BundleName'
       */
      bundleName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BundleVersion'
       */
      bundleVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointId'
       */
      endpointId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleCount'
       */
      ruleCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RuleBundle';
    status: 'ACTIVE';
    titleProperty: 'bundleId';
    type: 'object';
    visibility: undefined;
  };
}

export const RuleBundle = {
  type: 'object',
  apiName: 'RuleBundle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bundleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RuleBundle',
  },
} satisfies RuleBundle & { internalDoNotUseMetadata: { rid: string } } as RuleBundle;

import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-houki under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalDocument = defineObject({
  apiName: "LegalDocument",
  displayName: "Legal Document",
  pluralDisplayName: "Legal Documents",
  description: "A corporate legal document (ToS, privacy policy, NDA, contract, SLA) registered in the houki registry as an AT Protocol record.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    documentType: str(),
    title: str(),
    version: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRule = defineObject({
  apiName: "ComplianceRule",
  displayName: "Compliance Rule",
  pluralDisplayName: "Compliance Rules",
  description: "A discrete compliance rule extracted from a legal document, stored as an AT Protocol record in the houki collection.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleText: str(),
    severity: str(),
    sourceDocumentId: str(),
    extractedAt: ts(),
    isEnforceable: bool(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleBundle = defineObject({
  apiName: "RuleBundle",
  displayName: "Rule Bundle",
  pluralDisplayName: "Rule Bundles",
  description: "A grouped collection of compliance rules packaged for consumption by downstream actors in the authority chain.",
  primaryKeyPropertyApiName: "bundleId",
  titlePropertyApiName: "bundleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bundleId: str(),
    bundleName: str(),
    ruleCount: int(),
    publishedAt: ts(),
    isPublished: bool(),
    bundleVersion: str(),
    ruleId: str(),
    endpointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentRegistryEntry = defineObject({
  apiName: "DocumentRegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "An indexed entry in the document registry catalog, linking a legal document to its ISIC classification and metadata.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    isicCode: str(),
    catalogCategory: str(),
    indexedAt: ts(),
    isIndexed: bool(),
    linkedDocumentId: str(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "A Cloudflare Worker endpoint mapping an XRPC route to a kotoba slice function for the houki plane.",
  primaryKeyPropertyApiName: "endpointId",
  titlePropertyApiName: "endpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    endpointId: str(),
    routePath: str(),
    handlerFunction: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    compilationStatus: str(),
    bundleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentContainsRule = defineLink({
  apiName: "documentContainsRule",
  one: {
    object: objLegalDocument,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRule,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkRuleGroupedIntoBundle = defineLink({
  apiName: "ruleGroupedIntoBundle",
  one: {
    object: objComplianceRule,
    metadata: {
      apiName: "bundles",
      displayName: "bundles",
      pluralDisplayName: "bundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleBundle,
    metadata: {
      apiName: "memberRules",
      displayName: "memberRules",
      pluralDisplayName: "memberRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkDocumentIndexedByEntry = defineLink({
  apiName: "documentIndexedByEntry",
  one: {
    object: objLegalDocument,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRegistryEntry,
    metadata: {
      apiName: "indexedDocument",
      displayName: "indexedDocument",
      pluralDisplayName: "indexedDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkEndpointHandlesFunction = defineLink({
  apiName: "endpointHandlesFunction",
  one: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "servedBundles",
      displayName: "servedBundles",
      pluralDisplayName: "servedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleBundle,
    metadata: {
      apiName: "servingEndpoint",
      displayName: "servingEndpoint",
      pluralDisplayName: "servingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "endpointId",
});

export const linkBundleConsumedByEndpoint = defineLink({
  apiName: "bundleConsumedByEndpoint",
  one: {
    object: objRuleBundle,
    metadata: {
      apiName: "servingEndpoints",
      displayName: "servingEndpoints",
      pluralDisplayName: "servingEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "consumedBundles",
      displayName: "consumedBundles",
      pluralDisplayName: "consumedBundles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bundleId",
});

export const actionRegisterLegalDocument = defineCreateObjectAction({
  objectType: objLegalDocument,
  apiName: "register-legal-document",
  displayName: "Register Legal Document",
  description: "Registers a new corporate legal document in the houki registry as an AT Protocol record.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    documentType: reqStr(),
    title: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractComplianceRule = defineCreateObjectAction({
  objectType: objComplianceRule,
  apiName: "extract-compliance-rule",
  displayName: "Extract Compliance Rule",
  description: "Extracts a discrete compliance rule from a registered legal document and stores it as a record.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleText: reqStr(),
    severity: reqStr(),
    sourceDocumentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRuleBundle = defineCreateObjectAction({
  objectType: objRuleBundle,
  apiName: "publish-rule-bundle",
  displayName: "Publish Rule Bundle",
  description: "Publishes a grouped collection of compliance rules for consumption by downstream actors.",
  status: "active",
  parameterConfiguration: {
    bundleId: reqStr(),
    bundleName: reqStr(),
    ruleCount: reqInt(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIndexRegistryEntry = defineCreateObjectAction({
  objectType: objDocumentRegistryEntry,
  apiName: "index-registry-entry",
  displayName: "Index Registry Entry",
  description: "Creates or updates an indexed entry in the document registry catalog with ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    isicCode: reqStr(),
    catalogCategory: reqStr(),
    indexedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcEndpoint,
  apiName: "deploy-xrpc-endpoint",
  displayName: "Deploy XRPC Endpoint",
  description: "Deploys or updates a Cloudflare Worker endpoint mapping an XRPC route to a kotoba slice function.",
  status: "active",
  parameterConfiguration: {
    endpointId: reqStr(),
    routePath: reqStr(),
    handlerFunction: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

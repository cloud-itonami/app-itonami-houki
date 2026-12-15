export const REPO_FULL_NAME = "cloud-itonami/app-itonami-houki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-houki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.houkilegalregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHouki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Houki Legal Document Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the private-authority plane of the authority chain: a registry of corporate legal documents, compliance rules extracted from them, and bundles those rules are grouped into for downstream" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/houki-legal-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalDocument": "documentId",
  "ComplianceRule": "ruleId",
  "RuleBundle": "bundleId",
  "DocumentRegistryEntry": "entryId",
  "XrpcEndpoint": "endpointId"
} as const;
export const ACTION_BINDINGS = {
  "register-legal-document": {
    "objectType": "LegalDocument",
    "primaryKey": "documentId"
  },
  "extract-compliance-rule": {
    "objectType": "ComplianceRule",
    "primaryKey": "ruleId"
  },
  "publish-rule-bundle": {
    "objectType": "RuleBundle",
    "primaryKey": "bundleId"
  },
  "index-registry-entry": {
    "objectType": "DocumentRegistryEntry",
    "primaryKey": "entryId"
  },
  "deploy-xrpc-endpoint": {
    "objectType": "XrpcEndpoint",
    "primaryKey": "endpointId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

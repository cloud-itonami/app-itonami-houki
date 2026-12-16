export const REPO_FULL_NAME = "cloud-itonami/app-itonami-houki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-houki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.houkilegalregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHouki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Houki Legal Document Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the private-authority plane of the authority chain: corporate legal documents, compliance rules extracted from them, rule bundles for consumption, document registry entries, and XRPC endp" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "houkiLegalRegistryToRepositoryAnchor",
    "fromObject": "LegalDocument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "houkiLegalRegistryToCanonicalParent",
    "fromObject": "LegalDocument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/houki-legal-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalDocument": "entityId",
  "ComplianceRule": "entityId",
  "RuleBundle": "entityId",
  "DocumentRegistryEntry": "entityId",
  "XrpcEndpoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-legal-document": {
    "objectType": "LegalDocument",
    "primaryKey": "entityId"
  },
  "extract-compliance-rule": {
    "objectType": "ComplianceRule",
    "primaryKey": "entityId"
  },
  "publish-rule-bundle": {
    "objectType": "RuleBundle",
    "primaryKey": "entityId"
  },
  "index-registry-entry": {
    "objectType": "DocumentRegistryEntry",
    "primaryKey": "entityId"
  },
  "deploy-xrpc-endpoint": {
    "objectType": "XrpcEndpoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

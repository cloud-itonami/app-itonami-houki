<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-houki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-houki-v1`
- **Display Name**: Houki Legal Document Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `houkiLegalRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `houkiLegalRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `LegalDocument` (PK: `entityId`) — A corporate legal document such as a Terms of Service, privacy policy, NDA, contract, or SLA registered in the houki registry.
- `ComplianceRule` (PK: `entityId`) — A discrete compliance obligation extracted from a legal document, suitable for machine evaluation.
- `RuleBundle` (PK: `entityId`) — A grouped collection of compliance rules published for consumption by downstream actors in the authority chain.
- `DocumentRegistryEntry` (PK: `entityId`) — An index entry in the document registry catalog mapping legal documents to their ISIC classification and metadata.
- `XrpcEndpoint` (PK: `entityId`) — A Cloudflare Worker endpoint exposing houki functions via the AT Protocol XRPC interface.

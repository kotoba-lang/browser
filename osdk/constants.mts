export const REPO_FULL_NAME = "kotoba-lang/browser" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-browser-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kotobabrowserontology" as const;
export const ONTOLOGY_API_NAME = "kotobaLangBrowser" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Browser Engine Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba-only, WASM-only browser engine orchestrator covering navigation, document parsing, DOM virtualization, session lifecycle, and compatibility conformance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaBrowserOntologyToRepositoryAnchor",
    "fromObject": "NavigationRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaBrowserOntologyToCanonicalParent",
    "fromObject": "NavigationRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-browser-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NavigationRequest": "entityId",
  "VirtualDocument": "entityId",
  "BrowserSession": "entityId",
  "ConformanceManifest": "entityId",
  "ActorFrame": "entityId",
  "BrowserProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-navigation": {
    "objectType": "NavigationRequest",
    "primaryKey": "entityId"
  },
  "commit-dom-tree": {
    "objectType": "VirtualDocument",
    "primaryKey": "entityId"
  },
  "spawn-actor-frame": {
    "objectType": "ActorFrame",
    "primaryKey": "entityId"
  },
  "run-conformance-suite": {
    "objectType": "ConformanceManifest",
    "primaryKey": "entityId"
  },
  "persist-session-state": {
    "objectType": "BrowserSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

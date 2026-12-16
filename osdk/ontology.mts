import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNavigationRequest = defineObject({
  apiName: "NavigationRequest",
  displayName: "Navigation Request",
  pluralDisplayName: "Navigation Requests",
  description: "A capability-gated navigation event that initiates document loading through the kotoba browser pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetUrl: str(),
    originDomain: str(),
    isHttps: bool(),
    requestedAt: ts(),
    compatLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVirtualDocument = defineObject({
  apiName: "VirtualDocument",
  displayName: "Kotoba Virtual Document",
  pluralDisplayName: "Kotoba Virtual Documents",
  description: "An HTML-like document parsed into the kotoba:dom virtual document tree for layout and rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    domNodeCount: int(),
    renderReady: bool(),
    lastCommitAt: ts(),
    scriptExecutionCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserSession = defineObject({
  apiName: "BrowserSession",
  displayName: "Browser Session",
  pluralDisplayName: "Browser Sessions",
  description: "A persistent session lifecycle managing actor frames, event loops, and local session store state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileId: str(),
    isActive: bool(),
    crashCount: int(),
    openedAt: ts(),
    lastHeartbeatAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformanceManifest = defineObject({
  apiName: "ConformanceManifest",
  displayName: "Conformance Manifest",
  pluralDisplayName: "Conformance Manifests",
  description: "A WebExtension or DOM rules conformance test manifest used to validate browser compatibility scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestType: str(),
    specVersion: str(),
    passRate: dbl(),
    testCaseCount: int(),
    lastRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorFrame = defineObject({
  apiName: "ActorFrame",
  displayName: "Actor Frame",
  pluralDisplayName: "Actor Frames",
  description: "A kotoba-native actor frame that hosts local HTML or native actor execution within the browser event loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameType: str(),
    isolated: bool(),
    messageQueueDepth: int(),
    spawnedAt: ts(),
    wasmModuleHash: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserProfile = defineObject({
  apiName: "BrowserProfile",
  displayName: "Browser Profile",
  pluralDisplayName: "Browser Profiles",
  description: "A kotoba-native browser profile defining account state, origin rules, and Chrome-extension compatibility scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    accountLinked: bool(),
    extensionCount: int(),
    maturityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNavigationRequestTargetsDocument = defineLink({
  apiName: "navigationRequestTargetsDocument",
  one: {
    object: objNavigationRequest,
    metadata: {
      apiName: "targetDocuments",
      displayName: "targetDocuments",
      pluralDisplayName: "targetDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVirtualDocument,
    metadata: {
      apiName: "sourceRequests",
      displayName: "sourceRequests",
      pluralDisplayName: "sourceRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVirtualDocumentBelongsToSession = defineLink({
  apiName: "virtualDocumentBelongsToSession",
  one: {
    object: objVirtualDocument,
    metadata: {
      apiName: "sessionDocuments",
      displayName: "sessionDocuments",
      pluralDisplayName: "sessionDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
    metadata: {
      apiName: "documentSession",
      displayName: "documentSession",
      pluralDisplayName: "documentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrowserSessionHostsActorFrame = defineLink({
  apiName: "browserSessionHostsActorFrame",
  one: {
    object: objBrowserSession,
    metadata: {
      apiName: "sessionFrames",
      displayName: "sessionFrames",
      pluralDisplayName: "sessionFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorFrame,
    metadata: {
      apiName: "hostingSession",
      displayName: "hostingSession",
      pluralDisplayName: "hostingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConformanceManifestValidatesProfile = defineLink({
  apiName: "conformanceManifestValidatesProfile",
  one: {
    object: objConformanceManifest,
    metadata: {
      apiName: "validatedProfiles",
      displayName: "validatedProfiles",
      pluralDisplayName: "validatedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserProfile,
    metadata: {
      apiName: "validatingManifest",
      displayName: "validatingManifest",
      pluralDisplayName: "validatingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrowserProfileDefinesSession = defineLink({
  apiName: "browserProfileDefinesSession",
  one: {
    object: objBrowserProfile,
    metadata: {
      apiName: "profileSessions",
      displayName: "profileSessions",
      pluralDisplayName: "profileSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
    metadata: {
      apiName: "definingProfile",
      displayName: "definingProfile",
      pluralDisplayName: "definingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaBrowserOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaBrowserOntologyGovernedRecords",
      displayName: "kotobaBrowserOntologyGovernedRecords",
      pluralDisplayName: "kotobaBrowserOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNavigationRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotobaBrowserOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaBrowserOntologyDomainItems",
      displayName: "kotobaBrowserOntologyDomainItems",
      pluralDisplayName: "kotobaBrowserOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNavigationRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateNavigation = defineCreateObjectAction({
  objectType: objNavigationRequest,
  apiName: "initiate-navigation",
  displayName: "Initiate Navigation",
  description: "Creates a new capability-gated navigation request targeting a URL, applying compatibility rules and origin checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetUrl: reqStr(),
    originDomain: reqStr(),
    isHttps: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDomTree = defineCreateObjectAction({
  objectType: objVirtualDocument,
  apiName: "commit-dom-tree",
  displayName: "Commit DOM Tree",
  description: "Commits pending DOM mutations to the kotoba:dom virtual document and triggers layout/draw ops for GPU submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    domNodeCount: reqInt(),
    renderReady: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSpawnActorFrame = defineCreateObjectAction({
  objectType: objActorFrame,
  apiName: "spawn-actor-frame",
  displayName: "Spawn Actor Frame",
  description: "Spawns a new kotoba-native actor frame (HTML, native, or worker) within the browser event loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameType: reqStr(),
    isolated: reqBool(),
    messageQueueDepth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunConformanceSuite = defineCreateObjectAction({
  objectType: objConformanceManifest,
  apiName: "run-conformance-suite",
  displayName: "Run Conformance Suite",
  description: "Executes the full set of test cases defined in a conformance manifest and updates the pass rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestType: reqStr(),
    specVersion: reqStr(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPersistSessionState = defineCreateObjectAction({
  objectType: objBrowserSession,
  apiName: "persist-session-state",
  displayName: "Persist Session State",
  description: "Writes the current session state to the local session store for durability across browser restarts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileId: reqStr(),
    isActive: reqBool(),
    crashCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/browser — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-browser-v1`
- **Display Name**: Kotoba Browser Engine Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaBrowserOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaBrowserOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `NavigationRequest` (PK: `entityId`) — A capability-gated navigation event that initiates document loading through the kotoba browser pipeline.
- `VirtualDocument` (PK: `entityId`) — An HTML-like document parsed into the kotoba:dom virtual document tree for layout and rendering.
- `BrowserSession` (PK: `entityId`) — A persistent session lifecycle managing actor frames, event loops, and local session store state.
- `ConformanceManifest` (PK: `entityId`) — A WebExtension or DOM rules conformance test manifest used to validate browser compatibility scope.
- `ActorFrame` (PK: `entityId`) — A kotoba-native actor frame that hosts local HTML or native actor execution within the browser event loop.
- `BrowserProfile` (PK: `entityId`) — A kotoba-native browser profile defining account state, origin rules, and Chrome-extension compatibility scope.

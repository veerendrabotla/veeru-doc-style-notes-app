# MULTI-AGENT COORDINATION ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Coordinates specialized, governed agents during complex engineering orchestration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. AGENT ROLES & SCOPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Agents are strictly restricted to their domain skills:
- **Frontend Agent**: restricted to UI nodes, components, and CSS governance.
- **Backend Agent**: restricted to logic layers, API contracts, and service boundaries.
- **DB Agent**: restricted to schema definition and migration protocols.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. DETERMINISTIC ORCHESTRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Coordination Engine acts as the "Master Orchestrator." Agents do not talk to each other; they signal completion to the Task Graph, which then unlocks the next dependent task for the appropriate agent. This prevents uncontrolled cross-domain modifications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

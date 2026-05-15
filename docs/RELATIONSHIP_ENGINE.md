# RELATIONSHIP ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Relationship Engine is the "neural network" of the Project Intelligence system. It defines how nodes connect, how influence propagates through the graph, and how semantic meaning is derived from distance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. GRAPH ARCHITECTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Directed Acyclic Graphs (DAG)**: Used for hierarchies and data flows.
- **Bi-directional Mapping**: Used for semantic relations and mirrors.
- **Node Weighting**: Determined by the number of incoming vs. outgoing dependencies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. IMPACT PROPAGATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The engine calculates impact using a "Shockwave" algorithm:
- **Direct Impact (L1)**: High-confidence breakage.
- **Indirect Impact (L2)**: Likely regression areas.
- **Shadow Impact (L3+)**: Areas requiring automated test validation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. CORE RELATION TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Relation | Type | Weight | Direction |
| -------- | ---- | ------ | --------- |
| OWNS     | Structural | 1.0 | Parent -> Child |
| CALLS    | Functional | 0.8 | Outgoing |
| STORES   | Data | 0.9 | Source -> Sink |
| SECURES  | Logic | 1.0 | Flow Guard |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. SEMANTIC MAPPING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The engine doesn't just store links; it understands correlation.
- **Clustering**: Nodes with high inter-connectivity are automatically grouped into "Virtual Modules."
- **Orphan Detection**: Identification of nodes without incoming or outgoing semantic relationships.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# SEMANTIC ANALYSIS ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Semantic Analysis Engine is the deterministic layer responsible for computing structural metrics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. CORE METRICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Coupling Score**: Ratio of outgoing dependencies to potential targets. High coupling = Rigidity.
- **Entanglement**: The degree to which systems depend on each other bi-directionally.
- **Isolation Index**: Detection of nodes with few or no relationships (Orphans).
- **Fan-In / Fan-Out**: Identifying bottleneck systems vs. dispatcher systems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. GRAPH ANALYSIS PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. **SCALARS**: Extract basic counts (nodes, edges).
2. **VECTORS**: Calculate directionality and depth.
3. **CLUSTERS**: Group nodes based on relational affinity.
4. **INSIGHTS**: Map metrics to engineering health states.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

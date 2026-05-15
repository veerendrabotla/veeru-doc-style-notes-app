# HEATMAP ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Heatmap Engine provides visual density analysis of the engineering ecosystem. 
It helps identify "hot zones" – areas of high risk, high dependency, or high churn.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. METRICS & VISUALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The system maps metrics to visual attributes on the graph:

- **Dependency Density**: Node size and relationship line thickness.
- **Criticality Score**: Glow intensity and color saturation (Blue -> Orange -> Rose).
- **Protection Level**: Border weight and "Locked" indicator size.
- **Architecture Fragility**: Calculated score based on high coupling + low test coverage.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. HEATMAP LAYERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Risk Heatmap**: Highlights "Single Points of Failure" based on dependency chains.
- **Complexity Heatmap**: Identifies over-engineered systems (high node count per system).
- **Evolution Heatmap**: Shows areas of high recent modification (churn).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# RISK ANALYSIS ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computes deterministic risk scores based on dependency behavior and protection levels.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. RISK CATEGORIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **PROPAGATION RISK**: The potential for a change in Node A to break Node Z.
- **MODIFICATION RISK**: Calculated based on a node's protected status and its outgoing relations.
- **INFRASTRUCTURE RISK**: Risk scores for nodes marked as Level 4/Critical.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. BLAST RADIUS CALCULATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computes the total number of unique nodes impacted across all nodes of a specific change, weighted by relationship type and directionality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

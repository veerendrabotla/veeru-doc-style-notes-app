# CONTEXT RESOLUTION ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Context Resolution Engine is the intelligence layer responsible for 
dynamic engineering awareness. It determines "what matters right now" based 
on user focus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. CONTEXT RESOLUTION PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. **TRIGGER**: Node Selection or Search.
2. **EXPANSION**: Traversal of direct USES and DEPENDS_ON relations.
3. **INHERITANCE**: Fetching parent System/Domain constraints.
4. **IMPACT ANALYSIS**: Identifying downstream nodes vulnerable to this node.
5. **PRIORITIZATION**: Ranking connections by Criticality and Relation Weight.
6. **PROJECTION**: Generating the Context Side Panel and Graph Overlay.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. TRAVERSAL MODES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Vertical**: Tree-based (What is the parent? What are the children?).
- **Logical**: Relationship-based (What APIs does this use? What DB does it read?).
- **Security**: Permission-based (What protected systems govern this node?).
- **Temporal**: History-based (What changed recently that is related to this?).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. CONTEXT PRIORITIZATION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Priority Order:
1. **Direct Critical Dependencies** (Level 4+).
2. **Protected Parent Systems** (Inherited constraints).
3. **Downstream Impact Neighbors** (Direct risk).
4. **Active Workflow Partners** (Current implementation set).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. RUNTIME CONTEXT WINDOWS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The UI dynamically populates components based on resolution:
- **Relationship Map**: Sub-graph of immediate neighbors.
- **Risk Indicator**: Highlighting inherited or propagated "Protected" states.
- **Action Set**: Context-aware engineering tasks (e.g., "Analyze API calls").

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

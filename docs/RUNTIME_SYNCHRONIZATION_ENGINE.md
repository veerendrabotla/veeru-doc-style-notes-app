# RUNTIME SYNCHRONIZATION ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This document defines the real-time sync logic between the local filesystem 
and the in-memory engineering cognition graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. FILESYSTEM WATCHERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Recursive Monitoring**: Watches all `.md` files within the `projects/` directory.
- **Incremental Detection**: Differentiates between content-only changes (Markdown) versus structure-altering changes (YAML metadata).
- **Throttled Refresh**: Batch updates to the graph to prevent UI jitter during rapid file Save events.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. RUNTIME SYNCHRONIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Node Sync**: Updates the in-memory `DocNode` when its corresponding file is modified.
- **Relationship Re-linking**: If a node's `relationships` field in YAML changes, the engine recalculates all incoming and outgoing edges.
- **Dependency Propagation**: Updates status flags (e.g., "Stale") of all parent containers when a child dependency changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. INVALIDATION ENGINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Structural Invalidation**: Triggered by changes to `id`, `type`, or `relationships`. Requires a partial rebuild of the adjacency matrix.
- **Semantic Invalidation**: Triggered by `status` or `priority` changes. Impacts visual overlays and health scoring.
- **Cache Invalidation**: Clears context resolution caches for the affected node and its direct neighbors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. RUNTIME EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Event | Trigger | Action |
| ----- | ------- | ------ |
| NODE_CREATED | New file detected | Register node + Initial relationship scan |
| NODE_UPDATED | File modified | Re-parse metadata + Invalidate dependencies |
| NODE_DELETED | File removed | Prune node + Mark orphaned relationships |
| RELATION_MODIFIED | YAML links changed | Re-draw edges + Recalculate impact |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. PERFORMANCE RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Localized Recompute**: Never rebuild the entire graph for a single node change.
- **In-Memory Adjacency List**: Maintain a high-speed traversal index separate from the node data objects.
- **Worker Offloading**: Complex graph traversal (e.g., full impact analysis) is offloaded to background threads.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

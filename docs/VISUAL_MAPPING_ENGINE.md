# VISUAL MAPPING ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This document defines how engineering cognition is translated into visual space. It codifies the language of architecture diagrams, relationship graphs, and dependency heatmaps.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. COMPOSITION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Spatial Hierarchies**: High-level nodes (Domains/Systems) use larger, bordered containers. Low-level nodes (Scripts/APIs) use compact, monochromatic blocks.
- **Magnetic Clusters**: Related nodes are pulled together visually to represent logical affinity.
- **Depth Levels**: The canvas uses "z-index layers" to separate infrastructure from application logic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. RELATIONSHIP VISUALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Line Weight**: Heavy lines for hard dependencies (DEPENDS_ON), dashed lines for contextual references.
- **Directional Flow**: Always flow from Source to Target with animated particles for "Live" systems.
- **Color Coding**:
  - Blue: Stable / Standard
  - Amber: Warning / Deprecated
  - Rose: Critical / Protected
  - Emerald: Active / New

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. INTERACTIVE BEHAVIOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Contextual Higlight**: Hovering over a node dims the rest of the graph except for its direct dependencies (Focus Mode).
- **Drill-Down**: Double-clicking a System node "explodes" its container to show the underlying Features and Screens.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

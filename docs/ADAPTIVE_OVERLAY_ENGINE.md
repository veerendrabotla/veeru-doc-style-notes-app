# ADAPTIVE OVERLAY ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Dynamically modifies visual density and information depth in the graph UI based on viewport scale and operational context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. ZOOM-BASED DENSITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **MACRO (Zoom < 20%)**: Sector boundaries and high-level health heatmaps only.
- **MESO (Zoom 20-70%)**: Orchestration flows, major dependency edges, and domain labels.
- **MICRO (Zoom > 70%)**: Full telemetry, governance seals, execution traces, and semantic notes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. CONTEXTUAL LAYERING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Overlays are intelligently added or removed based on the active mode:
- **Execution Mode**: Prioritizes pipeline progress and blocked tasks.
- **Intelligence Mode**: Prioritizes drift projections and coupling signals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

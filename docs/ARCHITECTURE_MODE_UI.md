# ARCHITECTURE MODE UI
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Defines the visual logic for "Architecture Mode" – the primary canvas for 
engineering cognition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. CANVAS LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Powered by **React Flow** with custom node types:
- **ContainerNode**: Rectangular, grouped by Domain or System.
- **LogicNode**: Hexagonal, for APIs and Algorithms.
- **InterfaceNode**: Rounded, for Screens and Components.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. INTERACTIVE BEHAVIOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Edge Hover**: Highlights the specific relationship type (e.g., "SECURES").
- **Auto-Layout**: "Magnetic" force-directed layout for mess-reduction.
- **Focus Mode**: Selecting a node fades all non-essential relationships.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. VISUAL STATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Protected Nodes**: Golden border with subtle glow.
- **Deprecated Nodes**: Low opacity, strike-through text.
- **Critical Failure**: Red pulse in the relationship line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

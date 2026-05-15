# FILESYSTEM SPECIFICATION
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Defines the rigid structure of the engineering workspace. This ensures 
compatibility between human-readable folders and AI-readable nodes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. WORKSPACE STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```text
.pi-workspace/           # Hidden configuration and local index
projects/
  └── [project-name]/
       ├── nodes/        # Structured knowledge files
       │    ├── domains/
       │    ├── systems/
       │    ├── features/
       │    └── screens/
       ├── relationships/ # Conflict resolution and manual overrides
       ├── visual/       # Saved graph layouts and presets
       └── assets/       # Visual architecture assets (images, specs)
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. FILE FORMAT (HYBRID)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All node files are `.md` but must start with a YAML frontmatter block.

```yaml
---
id: SCREEN_ORDER_CONFIRM
type: Screen
status: stable
version: 1.4.2
relationships:
  - uses: COMPONENT_PRICE_CALC
  - depends_on: SYSTEM_PAYMENT
---

# Order Confirmation Screen

The final step in the checkout flow...
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. NAMING CONVENTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **Filenames**: Kebab-case (e.g., `payment-system.md`).
- **Node IDs**: SCREAMING_SNAKE_CASE (e.g., `SYSTEM_PAYMENT`).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

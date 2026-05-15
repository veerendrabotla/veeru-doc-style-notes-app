# TEMPLATE EXTRACTION ENGINE
VERSION: 1.0.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PURPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Extraction Engine is responsible for scrubbing project-specific content while retaining the "Engineering Soul" of the architecture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. EXTRACTION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **STRIP**: All paragraph text, sensitive code blocks, API keys, and private logic.
- **PRESERVE**: Node IDs (sanitized), hierarchy structure, relationship topology, and metadata (status, priority).
- **CONVERT**: Specific domain implementation into generic architecture placeholders.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. SANITIZATION PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. **SCALPEL**: Identify and remove all "Story" content from Markdown.
2. **FILTER**: Scrub YAML of owner information, file paths, and private tags.
3. **GENERALIZE**: Rename domain-specific nodes to architecture-generic IDs if requested.
4. **BLUEPRINT**: Generate a set of skeletal `.md` files that represent the original topology.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF DOCUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

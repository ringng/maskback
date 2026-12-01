# MaskBack — Open-Source Offline PII Redaction Engine

**Open engine, commercial packaging.**
MaskBack is a 100% local, zero-dependency, deterministic reversible PII redaction engine designed for safe AI workflows with ChatGPT, Claude, and Gemini.

- **Live Free Web Demo:** https://ringng.github.io/maskback/
- **Core Redaction Engine:** `src/maskback-engine.mjs` (MIT Licensed — fully auditable)
- **Engine Unit Tests (Synthetic):** `tests/synthetic.test.mjs` (zero real PII)
- **Synthetic File Fixtures:** `test-fixtures/` (`sample-clients.csv`, `sample-contract.md` — 100% synthetic sample files for local file workflow and upcoming MCP server testing)

## Security & Privacy Architecture

1. **Zero Outbound Requests:** Pure local regex detection and replacement. Zero telemetry, zero analytics, zero third-party scripts. Open browser DevTools -> Network tab or turn off Wi-Fi to verify.
2. **Deterministic Reversible Tokens:** Replaces Emails, Phones, Currency Amounts, Dates, IDs/SSNs/HKIDs, IP Addresses, and Custom Terms with consistent tokens (`[EMAIL_1]`, `[AMOUNT_1]`, `[TERM_1]`) for exact 1:1 restoration after AI processing.
3. **Session-Scoped In-Memory Mapping:** Mapping tables live strictly in RAM during an active session and can be purged immediately via `clearSession()`.

## Verify Core Engine Locally (Node.js 18+, Zero Dependencies)

Run the standalone engine unit test suite (uses synthetic data only):

    node tests/synthetic.test.mjs

*(Note: `tests/synthetic.test.mjs` verifies the core JavaScript redaction engine directly. The `test-fixtures/` directory provides synthetic `.csv` and `.md` files for manual batch testing and the upcoming local MCP server.)*

## Commercial Packaging (Pro / Professional Kit / Team License)

MaskBack Pro's redaction engine is the same open-source engine published in this repository. What commercial buyers pay for is the packaged offline GUI, batch file handling, saved presets, workflow policy templates, SOPs, and 12 months of bug fixes for reported defects and template errata — not the engine itself.

- **MaskBack Pro:** Standalone air-gapped single-file offline HTML app with native `.CSV` (RFC-4180 cell-safe), `.TXT`, and `.MD` batch masking & restoration, saved local presets, and no hard limit on custom terms.
- **MaskBack Professional Kit:** MaskBack Pro + editable Safe-AI Usage Policy Template, Redaction SOP, and Zero-Upload Excel/Word/PDF Export SOP.
- **MaskBack Team License:** Internal deployment for up to 5 devices (honour-based licence, no DRM, no activation server, no device telemetry).

## License

- Core engine (`src/maskback-engine.mjs`), synthetic tests (`tests/synthetic.test.mjs`), synthetic fixtures (`test-fixtures/`), and free web demo: **MIT License** (see `LICENSE`).
- Commercial Pro offline packages, policy templates, and SOP kits: Commercial License (not included in this repository).

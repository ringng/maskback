# Security, Privacy & Verification Guide

MaskBack is designed for professionals and developers who need deterministic, reversible PII redaction without sending raw sensitive data to third-party servers or opaque cloud APIs.

---

## 1. Architecture Guarantees

- **Zero Outbound Requests:** All redaction and restoration logic in `src/maskback-engine.mjs` runs 100% locally in memory using pure JavaScript regular expressions and string replacement.
- **Zero Analytics & Zero Telemetry:** No tracking pixels, no crash reporting, no usage telemetry, and no license activation phone-home calls.
- **Zero External CDNs:** All web pages (`index.html` and static use-case pages) use inline CSS and inline JavaScript only—no external fonts, scripts, or stylesheets.
- **Zero Runtime Dependencies:** Both the core engine (`maskback`) and the local MCP stdio server (`maskback-mcp`) have zero third-party npm runtime dependencies and zero `preinstall`, `install`, or `postinstall` lifecycle scripts.

---

## 2. `maskback-mcp` Session-Scoped In-Memory Vault

When using `maskback-mcp` (via local `stdio` transport in Claude Desktop, Cursor, or other MCP clients):

- **In-Memory Only:** Token-to-value mappings (e.g., `[EMAIL_1] -> alice@example.org`) are stored strictly in a session-scoped in-memory vault inside the local Node.js process.
- **No Mapping Leakage in Tool Responses:** `mask_text` returns only the redacted text and summary counts—never the underlying mapping table—so raw PII is not echoed back into the LLM context.
- **Ephemeral Lifecycle:** Mappings are cleared when the session is reset or when the local MCP process exits. Nothing is written to disk or transmitted over the network.

---

## 3. Restoration Integrity & Compliance Boundaries

- **LLM Token Handling:** Reversible restoration relies on the LLM preserving tokens verbatim (e.g., `[EMAIL_1]`, `[AMOUNT_1]`). If an LLM rewrites, truncates, drops, or fabricates a token, MaskBack reports any unrecognized tokens in `unknownTokens` rather than guessing. Always review restored outputs for missed or altered tokens before final distribution.
- **Not Legal Anonymization or Compliance Certification:** Masking / pseudonymization reduces accidental exposure of structured identifiers (emails, phones, IDs, amounts, dates, IP addresses, and custom terms), **but it does not constitute legal anonymization under GDPR, HIPAA Safe Harbor, CCPA, or any other regulatory framework**, nor does it provide compliance certification. Organizations remain responsible for their own data-governance, DPIA, and legal review requirements.

---

## 4. Self-Verification Commands for Buyers & Developers

You can independently audit the repository and `maskback-mcp` package locally using Node.js 18+:

### A. Inspect `package.json` for Lifecycle Scripts
Verify that `preinstall`, `install`, and `postinstall` are absent (run inside `maskback-mcp` or against any downloaded package):

```bash
node -e '
  const fs = require("fs");
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
  const scripts = pkg.scripts || {};
  const risky = ["preinstall", "install", "postinstall"].filter(k => k in scripts);
  console.log("Lifecycle scripts:", risky.length ? risky : "NONE");
  if (risky.length) process.exit(1);
'
```

### B. Preview Published Package Contents (`npm pack --dry-run`)
Inspect every file included in the `maskback-mcp` tarball before installing or running via `npx`:

```bash
npm pack --dry-run
```

### C. Run Local Core Engine & Security/Integrity Tests
In the `maskback` repository root (uses 100% synthetic data such as `example.org` and `Acme Synthetic` only):

```bash
node tests/synthetic.test.mjs
node tests/security-and-integrity.test.mjs
```

### D. Verify Live Endpoints (Optional)
Run the local health check to verify GitHub Pages, `sitemap.xml`, and the `maskback-mcp@0.1.0` npm registry metadata return HTTP 200:

```bash
node scripts/health-check.mjs
```

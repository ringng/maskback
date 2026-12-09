import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const BACKLOG_PATH = path.join(ROOT_DIR, "data", "seo-backlog.json");
const SITEMAP_PATH = path.join(ROOT_DIR, "sitemap.xml");
const BASE_URL = "https://ringng.github.io/maskback";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlPage(item) {
  const canonical = `${BASE_URL}/${item.slug}.html`;
  const title = escapeHtml(item.title);
  const h1 = escapeHtml(item.h1);
  const painPoint = escapeHtml(item.painPoint);
  const before = escapeHtml(item.syntheticBefore);
  const after = escapeHtml(item.syntheticAfter);

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${painPoint}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${painPoint}" />
  <meta property="og:url" content="${canonical}" />
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --surface-2: #f1f5f9;
      --border: #e2e8f0;
      --border-strong: #cbd5e1;
      --text: #0f172a;
      --text-muted: #475569;
      --text-subtle: #64748b;
      --accent: #059669;
      --accent-hover: #047857;
      --accent-soft: #ecfdf5;
      --accent-border: #a7f3d0;
      --accent-text: #065f46;
      --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
      --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.06);
      --radius: 12px;
      --radius-sm: 8px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Helvetica, Arial, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
    }

    [data-theme="dark"] {
      --bg: #0b1120;
      --surface: #0f172a;
      --surface-2: #1e293b;
      --border: #1e293b;
      --border-strong: #334155;
      --text: #f8fafc;
      --text-muted: #cbd5e1;
      --text-subtle: #94a3b8;
      --accent: #10b981;
      --accent-hover: #059669;
      --accent-soft: rgba(16, 185, 129, 0.14);
      --accent-border: rgba(16, 185, 129, 0.35);
      --accent-text: #6ee7b7;
      --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
      --shadow-md: 0 6px 18px rgba(0, 0, 0, 0.35);
    }

    *, *::before, *::after { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: var(--font-sans);
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
      padding: 20px 16px 48px;
    }

    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 24px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text);
    }

    .brand-icon {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--accent);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .brand-name {
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    .topbar-right {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .trust-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 999px;
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent-text);
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .trust-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
    }

    .icon-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text);
      font-size: 0.8125rem;
      font-weight: 600;
      cursor: pointer;
    }

    .icon-btn:hover { background: var(--surface-2); }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      padding: 22px;
      margin-bottom: 18px;
    }

    .hero h1 {
      margin: 0 0 10px;
      font-size: clamp(1.5rem, 3vw, 2.05rem);
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .hero p {
      margin: 0 0 18px;
      color: var(--text-muted);
      font-size: 1.02rem;
      max-width: 72ch;
    }

    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 10px 16px;
      border-radius: var(--radius-sm);
      font-family: inherit;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      text-decoration: none;
    }

    .btn-primary { background: var(--accent); color: #ffffff; }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-secondary { background: var(--surface); color: var(--text); border-color: var(--border-strong); }
    .btn-secondary:hover { background: var(--surface-2); }

    h2 {
      margin: 0 0 10px;
      font-size: 1.15rem;
      letter-spacing: -0.01em;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-bottom: 18px;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    @media (max-width: 780px) {
      .grid-3, .grid-2 { grid-template-columns: 1fr; }
    }

    .mini-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      box-shadow: var(--shadow-sm);
    }

    .mini-card h3 {
      margin: 0 0 6px;
      font-size: 0.98rem;
    }

    .mini-card p {
      margin: 0 0 10px;
      font-size: 0.88rem;
      color: var(--text-muted);
    }

    pre {
      margin: 0;
      padding: 12px;
      border-radius: var(--radius-sm);
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 0.78rem;
      overflow-x: auto;
      line-height: 1.5;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .code-label {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-subtle);
      margin-bottom: 6px;
    }

    .notice {
      padding: 12px 14px;
      border-radius: var(--radius-sm);
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-size: 0.86rem;
      color: var(--text-muted);
    }

    .use-cases-footer {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px 16px;
      font-size: 0.8rem;
      color: var(--text-subtle);
    }

    .use-cases-footer strong { color: var(--text-muted); }
    .use-cases-footer a { color: var(--accent-text); text-decoration: none; font-weight: 500; }
    .use-cases-footer a:hover { text-decoration: underline; }

    .footer-note {
      margin-top: 10px;
      text-align: center;
      font-size: 0.78rem;
      color: var(--text-subtle);
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="topbar">
      <a href="./" class="brand">
        <div class="brand-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        <span class="brand-name">MaskBack</span>
      </a>
      <div class="topbar-right">
        <div class="trust-badge">
          <span class="trust-dot" aria-hidden="true"></span>
          <span>100% Local &amp; Offline &bull; Zero outbound requests</span>
        </div>
        <button id="themeToggle" class="icon-btn" type="button" aria-label="Toggle dark or light theme">
          <span id="themeLabel">Dark</span>
        </button>
      </div>
    </header>

    <section class="card hero">
      <h1>${h1}</h1>
      <p>${painPoint}</p>
      <div class="btn-row">
        <a href="./" class="btn btn-primary">Open Free Web App</a>
        <a href="https://payhip.com/b/NtmL0" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Get MaskBack Pro &mdash; $29</a>
      </div>
    </section>

    <section class="card">
      <h2>Synthetic Before &amp; After Example</h2>
      <div class="grid-2">
        <div>
          <div class="code-label">Original Synthetic Input (Stays Local)</div>
          <pre>${before}</pre>
        </div>
        <div>
          <div class="code-label">Masked Output (Ready for AI Prompting)</div>
          <pre>${after}</pre>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Run Locally in Your MCP Client</h2>
      <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.92rem;">Use the open-source <code>maskback-mcp</code> local stdio server with Claude Desktop or Cursor. Token mappings remain in session-scoped process memory only.</p>
      <pre>npx -y maskback-mcp@0.1.0</pre>
    </section>

    <section class="grid-3" aria-label="Commercial editions">
      <div class="mini-card">
        <h3>MaskBack Pro &mdash; $29</h3>
        <p>Standalone single-file offline HTML app with batch .CSV, .TXT, and .MD masking, unlimited custom terms, and saved local presets.</p>
        <a href="https://payhip.com/b/NtmL0" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Get MaskBack Pro &mdash; $29</a>
      </div>
      <div class="mini-card">
        <h3>Professional Kit &mdash; $79</h3>
        <p>Includes MaskBack Pro offline app plus editable Safe-AI Usage Policy Template, Redaction SOP, and Zero-Upload Export SOP.</p>
        <a href="https://payhip.com/b/lwHM1" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Get Professional Kit &mdash; $79</a>
      </div>
      <div class="mini-card">
        <h3>Team License &mdash; $199</h3>
        <p>Everything in Professional Kit for up to 5 internal devices. Honour-based licence with zero activation server or telemetry.</p>
        <a href="https://payhip.com/b/XUwcE" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Get Team License &mdash; $199</a>
      </div>
    </section>

    <section class="notice">
      <strong>Compliance Boundary:</strong> MaskBack performs deterministic local masking/pseudonymization of structured identifiers and custom terms. Masking or pseudonymization is <strong>not</strong> legal anonymization under GDPR, HIPAA, or similar regulations, and does not constitute compliance certification. Always verify restored outputs if an AI model alters or omits tokens.
    </section>

    <nav class="use-cases-footer" aria-label="Use Cases">
      <strong>Use Cases:</strong>
      <a href="./">Free Web App</a>
      <a href="anonymize-csv-for-chatgpt.html">Anonymize CSV for ChatGPT</a>
      <a href="redact-client-contracts-for-ai.html">Redact Client Contracts for AI</a>
      <a href="offline-pii-scrubber-for-llm.html">Offline PII Scrubber for LLMs</a>
    </nav>
    <p class="footer-note">MaskBack &bull; 100% Local &amp; Offline PII Scrubber &bull; <a href="SECURITY.md" style="color:inherit;">Security &amp; Verification</a></p>
  </div>

  <script>
    (function () {
      var html = document.documentElement;
      var btn = document.getElementById("themeToggle");
      var label = document.getElementById("themeLabel");
      function apply(t) {
        html.setAttribute("data-theme", t);
        label.textContent = t === "dark" ? "Light" : "Dark";
        try { localStorage.setItem("maskback_theme", t); } catch (_) {}
      }
      var init = "light";
      try {
        var s = localStorage.getItem("maskback_theme");
        if (s === "dark" || s === "light") init = s;
      } catch (_) {}
      apply(init);
      btn.addEventListener("click", function () {
        apply(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    })();
  </script>
</body>
</html>
`;
}

function updateSitemap(pageUrl, today) {
  const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
  if (xml.includes(`<loc>${pageUrl}</loc>`)) {
    return false;
  }

  const entry = `  <url>\n    <loc>${pageUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>0.8</priority>\n  </url>\n`;
  const updated = xml.replace("</urlset>", `${entry}</urlset>`);
  if (updated === xml) {
    throw new Error("Could not find </urlset> closing tag in sitemap.xml");
  }
  fs.writeFileSync(SITEMAP_PATH, updated, "utf8");
  return true;
}

function main() {
  const backlog = JSON.parse(fs.readFileSync(BACKLOG_PATH, "utf8"));
  const nextItem = backlog.find((item) => item && item.published === false);

  if (!nextItem) {
    console.log("All SEO backlog items are already published. Exiting cleanly.");
    process.exit(0);
  }

  const outFile = `${nextItem.slug}.html`;
  const outPath = path.join(ROOT_DIR, outFile);
  const pageUrl = `${BASE_URL}/${outFile}`;
  const today = new Date().toISOString().slice(0, 10);

  fs.writeFileSync(outPath, buildHtmlPage(nextItem), "utf8");
  const sitemapUpdated = updateSitemap(pageUrl, today);

  nextItem.published = true;
  nextItem.publishedDate = today;
  fs.writeFileSync(BACKLOG_PATH, JSON.stringify(backlog, null, 2) + "\n", "utf8");

  console.log(`Generated: ${outFile}`);
  console.log(`Sitemap updated: ${sitemapUpdated}`);
}

main();

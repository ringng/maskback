import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createMaskBackEngine } from "../src/maskback-engine.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

function checkPackageLifecycleScripts(pkgPath) {
  if (!fs.existsSync(pkgPath)) return false;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const scripts = pkg.scripts || {};
  const forbidden = ["preinstall", "install", "postinstall"];
  for (const name of forbidden) {
    assert.equal(
      Object.prototype.hasOwnProperty.call(scripts, name),
      false,
      `${pkgPath} must not define lifecycle script "${name}"`
    );
  }
  return true;
}

// 1. Verify no preinstall/install/postinstall lifecycle scripts in package.json
const checkedRepos = [];
if (checkPackageLifecycleScripts(path.join(ROOT_DIR, "package.json"))) {
  checkedRepos.push("maskback/package.json");
}
if (checkPackageLifecycleScripts(path.resolve(ROOT_DIR, "..", "maskback-mcp", "package.json"))) {
  checkedRepos.push("maskback-mcp/package.json");
}

// 2. Verify core engine & static HTML pages have no suspicious outbound calls or trackers
const SUSPICIOUS_ENGINE_PATTERNS = [
  /\bfetch\s*\(/,
  /\bXMLHttpRequest\b/,
  /\bsendBeacon\b/,
  /\bWebSocket\b/,
  /node:http/,
  /node:https/,
  /node:net/,
  /node:dgram/
];

const engineSource = fs.readFileSync(path.join(ROOT_DIR, "src", "maskback-engine.mjs"), "utf8");
for (const rx of SUSPICIOUS_ENGINE_PATTERNS) {
  assert.equal(rx.test(engineSource), false, `Core engine must not match ${rx}`);
}

const SUSPICIOUS_HTML_PATTERNS = [
  /<script[^>]+src\s*=\s*["']https?:\/\//i,
  /<link[^>]+rel\s*=\s*["']stylesheet["'][^>]+href\s*=\s*["']https?:\/\//i,
  /google-analytics\.com/i,
  /googletagmanager\.com/i,
  /\bgtag\s*\(/,
  /mixpanel|hotjar|plausible\.io|segment\.com/i,
  /navigator\.sendBeacon/i,
  /\bfetch\s*\(/
];

const htmlFiles = fs
  .readdirSync(ROOT_DIR)
  .filter((f) => f.endsWith(".html"))
  .map((f) => path.join(ROOT_DIR, f));

assert.ok(htmlFiles.length >= 1, "Expected at least index.html");
for (const filePath of htmlFiles) {
  const html = fs.readFileSync(filePath, "utf8");
  for (const rx of SUSPICIOUS_HTML_PATTERNS) {
    assert.equal(rx.test(html), false, `${path.basename(filePath)} must not match ${rx}`);
  }
}

// 3. Verify masking & restoration integrity with synthetic data
const engine = createMaskBackEngine({ customTerms: ["Acme Synthetic"] });
const input = [
  "Partner: Acme Synthetic | Repeat: Acme Synthetic",
  "Primary: alex@example.org | Secondary: alex@example.org",
  "Budget: $12,500 USD | Date: 2026-05-01 | IP: 192.0.2.10"
].join("\n");

const { masked, count } = engine.mask(input);
assert.equal(count, 7, "Expected 7 masked occurrences");
assert.equal((masked.match(/\[TERM_1\]/g) || []).length, 2, "Repeated custom term must reuse [TERM_1]");
assert.equal((masked.match(/\[EMAIL_1\]/g) || []).length, 2, "Repeated email must reuse [EMAIL_1]");

// Exact round-trip
const exactRestore = engine.restore(masked);
assert.equal(exactRestore.restored, input);
assert.deepEqual(exactRestore.unknownTokens, []);

// Missing / dropped token in LLM output
const droppedOutput = "Partner: [TERM_1] | Budget: [AMOUNT_1]";
const droppedRestore = engine.restore(droppedOutput);
assert.equal(droppedRestore.restored, "Partner: Acme Synthetic | Budget: $12,500 USD");
assert.deepEqual(droppedRestore.unknownTokens, []);

// Duplicated token in LLM output
const duplicatedOutput = "Contact [EMAIL_1] and cc [EMAIL_1]";
const duplicatedRestore = engine.restore(duplicatedOutput);
assert.equal(duplicatedRestore.restored, "Contact alex@example.org and cc alex@example.org");
assert.deepEqual(duplicatedRestore.unknownTokens, []);

// Unknown / fabricated token in LLM output
const unknownOutput = "Contact [EMAIL_1] or [EMAIL_99] at [TERM_42]";
const unknownRestore = engine.restore(unknownOutput);
assert.equal(unknownRestore.restored, "Contact alex@example.org or [EMAIL_99] at [TERM_42]");
assert.deepEqual(unknownRestore.unknownTokens, ["[EMAIL_99]", "[TERM_42]"]);

console.log(
  `✅ Security & integrity tests passed! (Checked HTML files: ${htmlFiles.length}; package.json checked: ${checkedRepos.join(", ") || "none"})`
);

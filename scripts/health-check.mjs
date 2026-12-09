const TARGETS = [
  "https://ringng.github.io/maskback/",
  "https://ringng.github.io/maskback/sitemap.xml",
  "https://registry.npmjs.org/maskback-mcp/0.1.0"
];

async function checkUrl(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "maskback-health-check/1.0" }
    });
    const ok = res.status === 200;
    console.log(`${ok ? "PASS" : "FAIL"} [${res.status}] ${url}`);
    return ok;
  } catch (err) {
    console.error(`FAIL [ERR] ${url}: ${err.message}`);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const results = await Promise.all(TARGETS.map(checkUrl));
  if (results.some((ok) => !ok)) {
    process.exit(1);
  }
  console.log("All health checks returned HTTP 200.");
}

main();

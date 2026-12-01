import assert from "node:assert/strict";
import { createMaskBackEngine } from "../src/maskback-engine.mjs";

const syntheticInput = [
  "Client: Project Helios",
  "Contact: alex.chen@example-corp.test | Repeat: alex.chen@example-corp.test",
  "Phone: +852 9123 4567 | IP: 192.0.2.42",
  "IDs: 123-45-6789 and A123456(7)",
  "Fee: $145,000 USD on 2026-12-01"
].join("\n");

const engine = createMaskBackEngine({ customTerms: ["Project Helios"] });

const { masked, count } = engine.mask(syntheticInput);
assert.ok(count >= 8, `Expected at least 8 masked items, got ${count}`);
assert.ok(!masked.includes("alex.chen@example-corp.test"), "Email must be redacted");
assert.ok(!masked.includes("Project Helios"), "Custom term must be redacted");
assert.ok(!masked.includes("123-45-6789"), "Synthetic SSN must be redacted");
assert.ok(!masked.includes("A123456(7)"), "Synthetic HKID must be redacted");
assert.ok(!masked.includes("$145,000 USD"), "Amount must be redacted");
assert.ok(!masked.includes("192.0.2.42"), "IP must be redacted");

const emailTokens = masked.match(/\[EMAIL_\d+\]/g) || [];
assert.equal(emailTokens.length, 2, "Should contain two email tokens");
assert.equal(emailTokens[0], emailTokens[1], "Repeated email must reuse same token");

const secondPass = engine.mask(masked);
assert.equal(secondPass.masked, masked, "Existing tokens must not be double-masked");
assert.equal(secondPass.count, 0, "Zero new items should be masked on second pass");

const { restored, unknownTokens } = engine.restore(masked);
assert.equal(unknownTokens.length, 0, "No unknown tokens expected");
assert.equal(restored, syntheticInput, "Restored output must match original input 1:1");

engine.clearSession();
assert.equal(engine.getMappings().length, 0, "Mappings must be empty after clearSession()");
const afterClear = engine.restore(masked);
assert.ok(afterClear.unknownTokens.length > 0, "Cleared session must not restore prior tokens");

console.log("✅ All synthetic MaskBack Core Engine tests passed!");

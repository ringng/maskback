# MaskBack — 100% Local & Offline PII Scrubber for LLMs

**[Live Free Demo → https://ringng.github.io/maskback/](https://ringng.github.io/maskback/)**

Stop pasting raw client names, emails, phone numbers, tax IDs, and deal amounts into ChatGPT, Claude, or Gemini. **MaskBack** scrubs sensitive data locally in your browser using deterministic, reversible tokens—and restores the exact original values when the AI finishes writing.

---

## How It Works (3-Step Reversible Workflow)

1. **Mask** — Paste your contract, email, or notes into MaskBack. Sensitive values are detected locally and replaced with consistent tokens (`[EMAIL_1]`, `[PHONE_1]`, `[AMOUNT_1]`, `[DATE_1]`, `[ID_1]`, `[IP_1]`, `[TERM_1]`).
2. **Prompt AI** — Copy the masked text into ChatGPT, Claude, Gemini, or any LLM. The AI keeps full context without ever seeing real PII or confidential terms.
3. **Restore** — Paste the AI's reply back into MaskBack. Every token is swapped back to its exact original value from the in-memory Mapping Vault.

---

## Why MaskBack?

- **Single Standalone HTML File:** Zero build steps, zero backend servers, zero dependencies.
- **Zero External CDNs & Zero Network Calls:** No telemetry, no analytics, no third-party scripts—everything runs strictly inside browser memory.
- **Works in Airplane Mode:** Save and open locally offline; inspect the entire source in one file.
- **Deterministic Token Replacement:** Repeated entities map to the same token within a session (e.g., `sarah@acme.com` → `[EMAIL_1]` everywhere) so AI outputs remain coherent and 100% reversible.
- **In-Memory Mapping Vault:** View every `Token ↔ Original Value` pair live and wipe all mappings anytime with **Clear Session**.

### Supported Detectors
- **Emails** → `[EMAIL_1]`, `[EMAIL_2]`, ...
- **Phone Numbers** (US, UK, HK, and international formats) → `[PHONE_1]`, ...
- **Currency Amounts** (`$`, `€`, `£`, `¥`, `HK$`, `USD`, `EUR`, etc.) → `[AMOUNT_1]`, ...
- **Dates** (ISO, numeric, and written English formats) → `[DATE_1]`, ...
- **IDs & SSNs** (SSNs, EINs, HKIDs, card numbers, prefixed/labeled IDs) → `[ID_1]`, ...
- **IP Addresses** (IPv4) → `[IP_1]`, ...
- **Custom Sensitive Terms** (client names, companies, project codenames) → `[TERM_1]`, ...

---

## Free Web vs. MaskBack Pro Offline

| Feature | Free Web Version | MaskBack Pro Offline |
| :--- | :--- | :--- |
| **Price** | Free | **$9 one-time** (early bird, own offline file forever) |
| **100% Local & Offline Engine** | Included | Included |
| **Word Limit per Mask** | Up to 500 words | **Unlimited** |
| **Custom Sensitive Terms** | Up to 3 terms | **Unlimited** |
| **Input / Output** | Copy & paste | Copy, paste, **drag & drop `.csv`, `.txt`, `.md`** + 1-click file download |
| **CSV Handling** | — | **RFC-4180 cell-safe** masking, optional header preservation & proper re-quoting on restore |
| **Saved Client Term Presets** | — | **Saveable `localStorage` presets** (Load / Append / Delete) |
| **Access** | [Open Live Demo](https://ringng.github.io/maskback/) | [**Get MaskBack Pro ($9)**](https://payhip.com/b/NtmL0) |

---

## Local Usage (Free Version)

Clone the repo and open `index.html` directly in any modern browser—no server required:

```bash
git clone https://github.com/ringng/maskback.git
open maskback/index.html
```

# SEO Score API MCP server: let Claude or Cursor audit a site

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-seoscoreapi-seoscoreapi-mcp-b2dfb1e9/badge.svg)](https://www.tensorblock.co/mcp/servers/github-seoscoreapi-seoscoreapi-mcp-b2dfb1e9)

Ask Claude, Cursor, VS Code Copilot or Windsurf to audit any website for SEO, AI search visibility (GEO), ADA / WCAG accessibility and conversion, crawl it for broken pages, and track whether AI assistants cite your brand. Hosted at `https://seoscoreapi.com/mcp`, or run locally with `npx -y seoscoreapi-mcp`.

**[Get a free API key](https://seoscoreapi.com/?utm_source=github&utm_medium=readme&utm_campaign=mcp#signup)**: 20 audits a month, no card.

## Quickstart (60 seconds)

1. Get a free key at <https://seoscoreapi.com/#signup> (email, Google or GitHub). Keys start with `ssa_`.
2. Add the server to your assistant with one of the blocks below.
3. Ask: *"Audit https://example.com and give me the top 5 fixes."*

The hosted server needs no install. Clients that support MCP sign-in (OAuth) can skip the key: leave the header out and sign in to seoscoreapi.com when the client asks.

### Claude Code

```bash
claude mcp add --transport http seoscoreapi https://seoscoreapi.com/mcp \
  --header "Authorization: Bearer ssa_your_key_here"
```

Add `--scope user` to use it in every project. Or drop the `--header` line and run `/mcp` inside Claude Code to sign in.

### Claude (claude.ai and Claude Desktop)

**Customize > Connectors > + Add > Add custom connector.** Name `SEO Score API`, URL `https://seoscoreapi.com/mcp`, then choose **Sign in now** (or **No sign in** and add the request header `Authorization: Bearer ssa_your_key_here`). In a chat, turn it on under **+ > Connectors**.

Prefer a local server in Claude Desktop? Edit `claude_desktop_config.json` (Mac: `~/Library/Application Support/Claude/`, Windows: `%APPDATA%\Claude\`) and restart:

```json
{
  "mcpServers": {
    "seoscoreapi": {
      "command": "npx",
      "args": ["-y", "seoscoreapi-mcp"],
      "env": { "SEO_SCORE_API_KEY": "ssa_your_key_here" }
    }
  }
}
```

### Cursor

`~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "seoscoreapi": {
      "url": "https://seoscoreapi.com/mcp",
      "headers": { "Authorization": "Bearer ssa_your_key_here" }
    }
  }
}
```

### VS Code (GitHub Copilot)

`.vscode/mcp.json`. VS Code asks for the key once and stores it as a secret:

```json
{
  "inputs": [
    { "type": "promptString", "id": "seoscoreapi-key", "description": "SEO Score API key", "password": true }
  ],
  "servers": {
    "seoscoreapi": {
      "type": "http",
      "url": "https://seoscoreapi.com/mcp",
      "headers": { "Authorization": "Bearer ${input:seoscoreapi-key}" }
    }
  }
}
```

Then tick SEO Score API under **Configure Tools** in Copilot chat.

### Windsurf (Devin Desktop)

`~/.config/devin/mcp_config.json` (Windows: `%APPDATA%\devin\mcp_config.json`):

```json
{
  "mcpServers": {
    "seoscoreapi": {
      "url": "https://seoscoreapi.com/mcp",
      "transport": "http",
      "headers": { "Authorization": "Bearer ssa_your_key_here" }
    }
  }
}
```

Leave `headers` out to click **Authenticate** and sign in instead. Older Windsurf builds keep MCP settings in a different file; use the same URL and header there.

### Any other client

- **Remote (Streamable HTTP):** `https://seoscoreapi.com/mcp` with `Authorization: Bearer ssa_...` or `X-API-Key: ssa_...`, or MCP sign-in.
- **Local (stdio):** `npx -y seoscoreapi-mcp` with `SEO_SCORE_API_KEY` set. Node 18+.

Step-by-step guides for ChatGPT, Claude, Claude Code, Cursor, VS Code, Gemini CLI, Codex, Windsurf and Copilot Studio: <https://seoscoreapi.com/mcp-server>

## What to ask

| Ask your assistant | Tool it uses | Plan |
|---|---|---|
| "Audit https://example.com and give me the top 5 fixes, most important first." | `audit` | Free |
| "Check https://example.com/checkout for WCAG 2.1 AA accessibility issues and list the critical ones with the fix for each." | `accessibility_audit` | Starter and up |
| "Is https://example.com readable by AI assistants? Run an AI readability check and a GEO audit." | `ai_readability`, `geo_audit` | Free / Starter |
| "Do ChatGPT, Perplexity and Claude's crawlers get the same page a browser does at https://example.com?" | `agent_view` | Paid plans |
| "Track whether GPT, Gemini, Perplexity and Claude mention and cite Acme when people ask for an invoicing tool. Build starter prompts, create a weekly tracker and run it." | `citation_starter_prompts`, `create_citation_tracker`, `run_citation_tracker` | Starter and up |
| "Crawl example.com and list the broken pages, redirects and orphan pages." | `crawl_site` | Pro and up, or a Deep Audit credit |
| "Here is my Search Console export. Which page-2 queries should I work on first?" | `quick_wins` | Free |
| "Write an llms.txt file for example.com." | `llms_txt` | Free |

### Example: the first prompt

> Audit https://example.com and give me the top 5 fixes, most important first.

From a real `audit` call on December 1, 2026, the assistant gets a score of **66/100 (C)**, an AI readability score of 49 (F) and a prioritized fix list, and answers along these lines:

1. **Add a meta description** (high): there is none, so Google picks its own snippet.
2. **Add one H1** (high): the page has no main heading.
3. **Expand the content** (medium): 133 words is thin for ranking.
4. **Add a canonical tag** (medium): the page doesn't name its official URL.
5. **Add JSON-LD structured data** (medium): no Schema.org markup, so no rich results.

Every fix comes with a plain-English explanation and who fixes it (content, developer or marketing).

## Tools

The hosted server and the npm package share one tool definition (`tools.json`). Every call spends your plan's allowance exactly as the REST API does; a tool your plan doesn't include answers with the plan that does and an upgrade link.

| Tool | What it does | Plan |
|---|---|---|
| `audit` | SEO audit of one URL: score, grade, 80+ checks, AI readability, prioritized fixes. `include_core_web_vitals` adds measured LCP, INP and CLS | Free |
| `batch_audit` | Audit up to 10 URLs in one call | Starter |
| `compare` | Side-by-side diff of 2-5 URLs | Basic |
| `competitive_audit` | Your page against a competitor's for a keyword | Pro |
| `history` / `history_domains` | Score history for a URL; every domain this key audited, with a 30-day trend | Starter |
| `ai_readability` | How easily AI assistants can read, quote and cite a page | Free |
| `geo_audit` | GEO audit: 26 checks on how visible a page is to LLMs | Starter |
| `geo_brand_probe` | How often LLMs mention a brand | Basic |
| `agent_view` | What ChatGPT-User, GPTBot, PerplexityBot and ClaudeBot receive compared with a browser | Paid plans |
| `llms_txt` | Generate an llms.txt file for a domain | Free (curated version on Basic and up) |
| `accessibility_audit` | ADA / WCAG 2.1 AA audit (axe-core): violations, affected elements, plain-English fixes, lawsuit risk | Starter and up (monthly ADA allowance) |
| `conversion` | Conversion score: headline, CTA, trust, forms, objections | Free (full fix list on paid plans) |
| `trackers` | Third-party trackers and pixels a page loads | Free |
| `quick_wins` | Page-2 quick wins from Search Console rows or CSV you pass in | Free |
| `crawl_site` / `start_crawl` / `get_crawl` | Site crawl: broken pages, redirects, duplicate titles, orphans, slow pages | Pro and up, or a Deep Audit credit |
| `deep_audit` / `start_deep_audit` / `get_deep_audit` / `deep_audit_usage` | Deep Site Audit across 9 dimensions | Pro and up, or credits |
| `citation_starter_prompts` / `citation_suggest_prompts` | Prompts worth tracking for AI citations (no check spent) | Free |
| `create_citation_tracker` / `list_citation_trackers` / `get_citation_tracker` / `update_citation_tracker` / `delete_citation_tracker` | Track a brand's mentions and citations across GPT, Gemini, Perplexity and Claude | Starter and up |
| `run_citation_tracker` / `get_citation_run` / `citation_tracker_history` | Run a tracker, read a run, read the trend (`change_date` gives before vs after) | Starter and up, metered in checks |
| `citation_check` | One-off citation check for one brand and one prompt | Starter and up, metered in checks |
| `citation_topups` / `citation_auto_reload` | Citation check balance, top-up packs, auto-reload setting (read-only) | Any key |
| `add_monitor` / `list_monitors` / `remove_monitor` | Scheduled re-audits with an email when the score drops | Free (1 URL), more on paid plans |
| `add_geo_monitor` / `list_geo_monitors` / `geo_monitor_history` / `remove_geo_monitor` | Scheduled GEO audits | Basic |
| `usage` / `report_url` | Plan and remaining quota; a shareable report link for a domain | Free |
| `backlinks`, `citation_topup_checkout` | Audit-fed backlink sample; Stripe Checkout link for a top-up pack | npm package only, not on the hosted server |

Not exposed on purpose: PDF report files (a tool result is text; `audit` returns the same data), turning auto-reload on, and account actions (sign-up, upgrade, key rotation). Those stay in your dashboard.

## Free vs paid

| | Free | Starter | Basic | Pro |
|---|---|---|---|---|
| Price | $0, no card | $9/mo | $15/mo | $39/mo |
| Audits a month | 20 | 200 | 1,000 | 5,000 |
| Checks scored | 50+ (core SEO + AI readability) | all 80+ | all 80+ | all 80+ |
| Accessibility (ADA / WCAG) audits a month | | 5 | 20 | 100 |
| GEO audits a month | | 3 | 10 | 10 |
| AI citation tracking | | 150 checks, 15 prompts | 500 checks, 30 prompts | 1,500 checks, 75 prompts |
| Score monitors | 1 | 5 | 10 | 25 |
| Deep Site Audits and crawls | credits | credits | credits | 20 a month |

Ultra ($99/mo) and Scale ($249/mo) raise the limits. Current prices and limits: <https://seoscoreapi.com/#pricing>

## Troubleshooting

- **The tools are listed but every call fails with 401.** Listing works without a key; calls need one. Add the `Authorization: Bearer ssa_...` header or sign in, and check the key has no stray spaces.
- **A tool answers that it needs a plan.** The answer names the plan and links to the upgrade. Free keys cover `audit`, `ai_readability`, `conversion`, `trackers`, `quick_wins`, `llms_txt`, `usage` and one score monitor.
- **The assistant doesn't use the tools.** Make sure the server is switched on for the chat (Claude: **+ > Connectors**; Copilot: **Configure Tools**), then ask by name: "Run an SEO audit on https://...".
- **URL errors.** Include the protocol: `https://example.com`, not `example.com`.
- **A crawl or Deep Audit returns a job id instead of a result.** The hosted server waits up to 90 seconds, then hands back the job; ask the assistant to check it again (`get_crawl` / `get_deep_audit`).
- **Local server: "SEO_SCORE_API_KEY env var is not set".** Put the key in the `env` block of the client's config (desktop apps don't read your shell profile), then restart the client.
- **Quota used up.** Ask "what's my SEO Score API usage?" (`usage`).

### Local server settings

| Env var | Default | Purpose |
|---|---|---|
| `SEO_SCORE_API_KEY` | (none) | Your API key |
| `SEO_SCORE_BASE_URL` | `https://seoscoreapi.com` | API host |
| `SEO_SCORE_DEEP_AUDIT_URL` | `SEO_SCORE_BASE_URL` | Deep Audit host (`SEO_SCORE_ENGINE_URL` is read as a fallback) |

## Links

- Free API key: <https://seoscoreapi.com/?utm_source=github&utm_medium=readme&utm_campaign=mcp#signup>
- Try it without a key: [free SEO check](https://seoscoreapi.com/free-seo-check) and [free accessibility check](https://seoscoreapi.com/free-accessibility-check)
- Setup guide per assistant: <https://seoscoreapi.com/mcp-server>
- API docs: <https://seoscoreapi.com/docs>
- Pricing: <https://seoscoreapi.com/#pricing>
- npm: [`seoscoreapi-mcp`](https://www.npmjs.com/package/seoscoreapi-mcp) · MCP Registry: `io.github.SeoScoreAPI/seoscoreapi-mcp`
- Questions: [aaron@seoscoreapi.com](mailto:aaron@seoscoreapi.com)

## License

MIT

<!-- mcp-name: io.github.SeoScoreAPI/seoscoreapi-mcp -->

# Changelog

## 1.6.0 (2026-12-01)

- README rewritten for "let Claude or Cursor audit a site": quickstart for the hosted server and npx, example prompts, tools table, free vs paid.

- `start_crawl` and `start_deep_audit` name the tool to poll (`poll_tool`, `next_step`) instead of
  a REST path. The audit hint for Core Web Vitals names `include_core_web_vitals`, not `cwv=true`.
- Tool descriptions and server instructions no longer carry prices or sales wording (Claude
  Connectors Directory review rules). Plan requirements stay. The hosted server no longer offers
  `citation_topup_checkout` or `backlinks` (not open to customers yet); the stdio package still does.
- `history` returns the most recent points instead of the oldest, so `summary` ends at the latest
  audit. `history_domains` takes `limit` (default 100) and returns `total`. `citation_check`
  declares `domains` as required, as the API already did.
- `agent_view` tool: `GET /agent-view`, what ChatGPT-User, GPTBot, PerplexityBot and ClaudeBot
  receive compared with a browser (blocks, challenge pages, text parity, content that needs
  JavaScript). Paid plans; counts as one audit.
- `citation_tracker_history`: optional `change_date` and `runs` add `before_after`, the runs
  before that date compared with the runs on or after it, per engine, with counts and a plain
  note when there are too few runs to compare.

## 1.5.1 (2026-11-14)

- `usage`: the plan key can now be `scale`, the new plan above Ultra (100,000 audits a
  month).
- Docs: a tool your plan doesn't include returns a 403 naming the plan that includes it,
  with a one-click upgrade link; the public scoreboard is opt-in (audits are private by
  default).

## 1.5.0 (2026-11-09)

- Tool definitions moved to `tools.json`, which the hosted server at
  `https://seoscoreapi.com/mcp` serves too, so both list identical tools.
- Every tool now has a `title`, `annotations` (`readOnlyHint`, `destructiveHint`,
  `idempotentHint`, `openWorldHint`) and an `outputSchema`; every input property has a
  description (with enums, ranges and examples where they apply), and unknown arguments
  are refused by the schema (`additionalProperties: false`).
- Results carry `structuredContent` (the JSON object) next to the text. `report_url`
  returns `{url}` and `llms_txt` `{llms_txt}` there; the text is unchanged.
- The server sends `instructions` (where to start, how to get a free key) and a title.
- `server.json` lists the hosted endpoint under `remotes` (Streamable HTTP; API key as
  `Authorization: Bearer` or OAuth sign-in).
- `gemini-extension.json` + `GEMINI.md` make the public mirror a Gemini CLI extension
  (`gemini extensions install https://github.com/SeoScoreAPI/seoscoreapi-mcp`): it points
  at the hosted server (`httpUrl`), and `/mcp auth seoscoreapi` signs in. No key in a file.

## 1.4.2 (2026-10-20)

- `create_citation_tracker`, `update_citation_tracker` and `citation_check` now offer
  every engine the API accepts: `gpt` (one of the API's defaults, previously not
  selectable) and `nova` were missing. The `engines` field says which are the defaults and
  that `chatgpt` needs an OpenAI key on the server.
- `run_citation_tracker`: a run over 45 seconds now comes back as `{run_id, status: "running",
  poll}` (the API answers 202 instead of timing out); poll `get_citation_run` until it is
  `completed`.
- The server reports its version as 1.4.2 (`lib.js` still said 1.4.0 in 1.4.1).

## 1.4.1 (2026-10-08)

Packaging only, no behaviour change: `mcpName`, `server.json` and `glama.json` for the MCP
registries, an MIT `LICENSE` file, and `repository` now points at the public mirror
(github.com/SeoScoreAPI/seoscoreapi-mcp).

## 1.4.0 (2026-10-07)

Core Web Vitals are now opt-in on the API, so audits no longer wait on Google
PageSpeed Insights unless asked:

- `audit` and `batch_audit` take `include_core_web_vitals` (boolean, default false). When
  true the audit also returns measured LCP, INP, CLS, FCP and TTFB under `core_web_vitals`;
  the first measurement of a URL adds about 10 seconds and is cached for 24 hours.
- Without it `core_web_vitals.status` is `not_requested`.
- The option needs an API key: the keyless demo audit never measures Core Web Vitals.

## 1.3.0 (2026-10-06)

Catches the server up with the API. New tools:

- `accessibility_audit`, `ai_readability`, `trackers`, `conversion`, `quick_wins`, `llms_txt`.
- `compare`, `competitive_audit`, `remove_monitor`.
- GEO: `geo_audit`, `geo_brand_probe`, `add_geo_monitor`, `list_geo_monitors`,
  `geo_monitor_history`, `remove_geo_monitor`.
- Site crawl: `crawl_site` (waits for the result), `start_crawl`, `get_crawl`.
- AI citations: `citation_starter_prompts`, `citation_suggest_prompts`,
  `create_citation_tracker`, `list_citation_trackers`, `get_citation_tracker`,
  `update_citation_tracker`, `delete_citation_tracker`, `run_citation_tracker`,
  `get_citation_run`, `citation_tracker_history`, `citation_check`, `citation_topups`,
  `citation_topup_checkout`, `citation_auto_reload` (read-only).
- Not added: report file export (`/audit/export` returns a binary PDF) and any way to
  turn auto-reload on (the API has none for API keys). See the README.
- Tests for the new tools (`test/endpoints.test.js`).

## 1.2.0 (2026-10-02)

- Deep Audit calls go to the main host, `https://seoscoreapi.com`
  (`POST /site-audit`, `GET /site-audit/{job_id}`, `GET /deep-audit/usage`), instead of
  `engine.seoscoreapi.com`. The old host still works.
- New env var `SEO_SCORE_DEEP_AUDIT_URL` to override the Deep Audit host (defaults to
  `SEO_SCORE_BASE_URL`; `SEO_SCORE_ENGINE_URL` is still honoured as a fallback).
- New tools: `start_deep_audit`, `get_deep_audit`, `deep_audit_usage`.
- `deep_audit` takes an optional `timeout_seconds` (default 600, was a fixed 5 minutes) and,
  on timeout, returns the `job_id` so the agent can keep polling with `get_deep_audit`.
- Requests send a `User-Agent: seoscoreapi-mcp/<version>` header.
- Handlers moved to `lib.js` (no behaviour change for the other tools) with tests
  (`npm test`, Node's built-in runner).

## 1.1.0

- `deep_audit` tool (engine host).

Earlier releases: see the git history of `sdks/mcp`.

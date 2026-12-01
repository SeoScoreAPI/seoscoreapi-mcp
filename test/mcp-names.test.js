// MCP answers name MCP tools and parameters, not REST ones. No network: lib.js only.
import test from "node:test";
import assert from "node:assert/strict";
import { createDispatcher } from "../lib.js";

function dispatcher(answer) {
  const fetchImpl = async () => ({ ok: true, status: 200, text: async () => JSON.stringify(answer) });
  return createDispatcher({ apiKey: "test-key", fetchImpl, pollIntervalMs: 1 });
}

const body = (r) => JSON.parse(r.content[0].text);

test("audit hint names the MCP parameter", async () => {
  const out = body(await dispatcher({ core_web_vitals: { hint: "Add cwv=true to this request to include them." } })("audit", { url: "https://example.com" }));
  assert.match(out.core_web_vitals.hint, /include_core_web_vitals/);
  assert.doesNotMatch(out.core_web_vitals.hint, /cwv=true/);
});

for (const [tool, getter, poll] of [["start_crawl", "get_crawl", "/crawl/j1"], ["start_deep_audit", "get_deep_audit", "/site-audit/j1"]]) {
  test(`${tool} names ${getter}`, async () => {
    const out = body(await dispatcher({ job_id: "j1", status: "queued", poll })(tool, { url: "https://example.com" }));
    assert.strictEqual(out.poll_tool, getter);
    assert.match(out.next_step, new RegExp(getter));
    assert.strictEqual(out.poll, undefined);
  });
}

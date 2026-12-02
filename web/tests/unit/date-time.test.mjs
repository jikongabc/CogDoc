import assert from "node:assert/strict";
import test from "node:test";
import { formatDateTime } from "../../lib/utils.ts";

test("an invalid audit timestamp does not interrupt formatting adjacent records", () => {
  const iso = "2026-08-01T00:00:00Z";
  const ms = Date.parse(iso);
  const expected = new Date(ms).toLocaleString("zh-CN", {
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  });
  assert.deepEqual(
    [iso, 8640000000000001, ms / 1000, "bad-date", ms, null].map(formatDateTime),
    [expected, "—", expected, "—", expected, "—"],
  );
});

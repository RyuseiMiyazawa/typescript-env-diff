import assert from "node:assert/strict";
import { diffEnv } from "../src/envDiff.js";

const result = diffEnv(
  { API_URL: "a", DEBUG: "false", TZ: "UTC" },
  { API_URL: "b", LOG_LEVEL: "info", TZ: "UTC" },
);

assert.deepEqual(result.added, ["LOG_LEVEL"]);
assert.deepEqual(result.removed, ["DEBUG"]);
assert.deepEqual(result.changed, ["API_URL"]);
console.log("OK");

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf-8"));
}

describe("OpenCode/Kilo plugin-only config (#574)", () => {
  it("OpenCode ships plugin-only config (no redundant MCP child)", () => {
    const cfg = readJson("configs/opencode/opencode.json") as any;
    expect(cfg.mcp).toBeUndefined();
    expect(cfg.plugin).toEqual(["context-mode"]);
  });

  it("KiloCode ships plugin-only config (no redundant MCP child)", () => {
    const cfg = readJson("configs/kilo/kilo.json") as any;
    expect(cfg.mcp).toBeUndefined();
    expect(cfg.plugin).toEqual(["context-mode"]);
  });
});

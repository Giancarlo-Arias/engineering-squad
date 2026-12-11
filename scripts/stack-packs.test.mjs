import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");
const json = (path) => JSON.parse(read(path));
const marketplace = json(".claude-plugin/marketplace.json");
const adopt = read("plugins/engineering-squad/skills/adopt/SKILL.md");
for (const [id, agent, expectedChecks] of [
  ["nextjs", "fullstack-nextjs", ["types", "lint", "layers", "test", "build"]],
  ["react-native", "mobile-react-native", ["types", "lint", "layers", "doctor", "test", "bundle-android", "bundle-ios"]],
]) {
  const name = "engineering-squad-" + id;
  const plugin = "plugins/" + name;
  const skill = plugin + "/skills/stack-" + id;
  const component = json(skill + "/component.json");
  test(id + " marketplace, agent and adopt registration", () => {
    const entry = marketplace.plugins.find((p) => p.name === name);
    assert.equal(entry.source, "./" + plugin);
    assert.deepEqual(entry.dependencies, ["engineering-squad"]);
    assert.equal(json(plugin + "/.claude-plugin/plugin.json").name, name);
    assert.equal(component.stack, id);
    assert.equal(component.agent, name + ":" + agent);
    assert.match(read(plugin + "/agents/" + agent + ".md"), /^model: sonnet$/m);
    assert.ok(adopt.includes(component.agent));
    assert.ok(read(plugin + "/skills/feature-" + id + "/SKILL.md").includes(component.agent));
  });
  test(id + " local and CI commands match in order", () => {
    assert.deepEqual(component.component.checks.map((c) => c.name), expectedChecks);
    const ci = read(skill + "/templates/ci-job.yml");
    const runs = [...ci.matchAll(/^\s+run: (.+)$/gm)].map((m) => m[1]);
    assert.deepEqual(runs, [component.component.setup, ...component.component.checks.map((c) => c.run)]);
    const scripts = json(skill + "/templates/package.scripts.json").scripts;
    for (const {run} of component.component.checks) {
      const script = /^pnpm run (\S+)/.exec(run)?.[1];
      assert.ok(script && scripts[script], run + " must refer to a real script");
    }
    assert.match(ci, /persist-credentials: false/);
    assert.match(ci, /contents: read/);
    assert.ok(!/eas (?:build|submit|update)|vercel deploy/.test(ci));
  });
  test(id + " required templates and references exist", () => {
    for (const path of ["architecture", "auth-security", "design-accessibility", "testing", "deploy"]) {
      assert.ok(existsSync(join(root, skill, "reference", path + ".md")));
    }
    for (const path of ["ci-job.yml", "package.scripts.json", ".dependency-cruiser.cjs", "eslint.config.mjs", ".nvmrc", ".env.example"]) {
      assert.ok(existsSync(join(root, skill, "templates", path)));
    }
    for (const rule of component.forbidden) assert.ok(new RegExp(rule.pattern));
  });
  test(id + " secret and token guard patterns distinguish unsafe and ordinary input", () => {
    const patterns = component.forbidden.map((f) => new RegExp(f.pattern));
    const unsafe = id === "nextjs" ? "process.env.NEXT_PUBLIC_ACCESS_TOKEN" : "process.env.EXPO_PUBLIC_PRIVATE_KEY";
    const safe = id === "nextjs" ? "process.env.NEXT_PUBLIC_API_URL" : "process.env.EXPO_PUBLIC_API_URL";
    assert.ok(patterns.some((p) => p.test(unsafe)));
    assert.ok(!patterns.some((p) => p.test(safe)));
    assert.ok(patterns.some((p) => p.test(id === "nextjs" ? 'localStorage.setItem("accessToken", token)' : 'AsyncStorage.setItem("accessToken", token)')));
    assert.ok(!patterns.some((p) => p.test('localStorage.setItem("theme", value)')));
  });
}
test("specific framework detection precedence is documented", () => {
  assert.match(adopt, /declaring \x60next\x60 is \x60nextjs\x60/);
  assert.match(adopt, /declaring \x60react-native\x60 or \x60expo\x60 is \x60react-native\x60/);
  assert.match(adopt, /specific framework dependencies take precedence/);
  assert.match(adopt, /bare native projects require explicit adaptations/);
});
test("native QA is distinguished from browser QA and native release", () => {
  const feature = read("plugins/engineering-squad/skills/feature/SKILL.md");
  const orchestrator = read("plugins/engineering-squad/agents/orchestrator.md");
  assert.match(feature, /native mobile UI/);
  assert.match(orchestrator, /device\/emulator/);
  assert.match(read("plugins/engineering-squad/skills/deploy-check/SKILL.md"), /JS exports\n   verify bundling only/);
});

for (const id of ["node-typescript", "react", "nextjs", "react-native"]) {
  test(id + " defaults to pnpm and uses the same commands in CI", () => {
    const skill = "plugins/engineering-squad-" + id + "/skills/stack-" + id;
    const spec = json(skill + "/component.json").component;
    const ci = read(skill + "/templates/ci-job.yml");
    assert.equal(spec.setup, "pnpm install --frozen-lockfile");
    assert.equal(spec.audit, "pnpm audit --prod");
    assert.ok(spec.checks.every(({run}) => run.startsWith("pnpm run ")));
    assert.match(spec.start.run, /^pnpm run /);
    assert.deepEqual([...ci.matchAll(/^\s+run: (.+)$/gm)].map(m => m[1]), [spec.setup, ...spec.checks.map(c => c.run)]);
    assert.match(ci, /pnpm\/action-setup@[a-f0-9]{40}/);
    assert.ok(ci.indexOf("pnpm/action-setup") < ci.indexOf("actions/setup-node"));
    assert.match(ci, /package_json_file: <path>\/package\.json/);
    assert.match(ci, /cache: pnpm/);
    assert.match(ci, /cache-dependency-path: <path>\/pnpm-lock\.yaml/);
    assert.doesNotMatch(ci, /package-lock\.json|cache: npm|run: npm /);
  });
}
test("adoption defaults new JS projects to pnpm but preserves existing package managers", () => {
  assert.match(adopt, /pnpm is the default for new projects/);
  assert.match(adopt, /preserve them unless the user explicitly approves migration/);
  assert.match(adopt, /Never generate a second lockfile/);
});

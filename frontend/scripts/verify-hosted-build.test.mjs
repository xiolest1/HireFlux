import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm, rmdir, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";
import test from "node:test";
import { load } from "js-yaml";
import { publicationReceiptFacts, verifyHostedBuild, verifyPublicationBuild, verifyHostedBuildFixture } from "./verify-hosted-build.mjs";
import { renderHostedHeaders, reviewedPublicDeployments } from "../src/publicDeploymentPolicy.mjs";

const publicConfig = { apiBaseUrl: "https://phase3e-example.execute-api.us-east-1.amazonaws.com",
  siteUrl: "https://main.phase3e-example.amplifyapp.com", workspaceMode: "demo" };
const runtimeRegistration = ["/api/v1/auth/config", "self_registration_enabled", "OAUTH_SIGNUP_DECISION_EXPIRED"];

const fictionalProduction = {
  environment: "production", siteOrigin: "https://fictional-production.example.com", apiOrigin: "https://fictional-api.example.com",
  capabilities: ["demo", "cognito"], cognito: { issuer: "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_FICTIONAL",
    clientId: "FICTIONALPUBLICCLIENT", domain: "https://fictional-provider.auth.us-east-1.amazoncognito.com" },
  callbackUrl: "https://fictional-production.example.com/auth/callback", logoutUrl: "https://fictional-production.example.com/auth/signed-out", selfRegistrationEnabled: false,
};

async function fixture(run) {
  const directory = await mkdtemp(path.join(tmpdir(), "hireflux-hosted-build-"));
  try {
    await mkdir(path.join(directory, "assets"));
    await writeFile(path.join(directory, "index.html"), `<meta property="og:url" content="${publicConfig.siteUrl}">`);
    await writeFile(path.join(directory, "assets/app.js"), `const endpoint = "${publicConfig.apiBaseUrl}";`);
    await run(directory);
  } finally {
    const relative = path.relative(path.resolve(tmpdir()), path.resolve(directory));
    assert.ok(relative && !relative.startsWith("..") && !path.isAbsolute(relative));
    await rm(directory, { recursive: true, force: true });
  }
}

test("deployment artifact requires explicit public API/site URLs and the existing demo mode", async () => {
  await fixture(async (directory) => {
    assert.deepEqual(await verifyHostedBuild(directory, publicConfig), {
      file_count: 2, source_maps: false, public_urls_present: true, private_material_and_local_endpoints: "absent",
    });
    for (const config of [{ ...publicConfig, apiBaseUrl: "http://localhost:8000" },
      { ...publicConfig, workspaceMode: "local" }, { ...publicConfig, siteUrl: "https://staging.invalid" }]) {
      await assert.rejects(verifyHostedBuild(directory, config));
    }
  });
});

test("normal publication rejects unreviewed builds for either bound environment", async () => {
  await fixture(async (directory) => {
    assert.ok(reviewedPublicDeployments.production);
    await assert.rejects(verifyPublicationBuild(directory, { ...publicConfig, environment: "production" }), /unbound or mismatched/);
    await assert.rejects(verifyPublicationBuild(directory, { ...publicConfig, environment: "staging" }), /unbound or mismatched/);
  });
});

test("each reviewed artifact requires redirects, CLOSED registration and no other deployment identity", async () => {
  for (const [environment, other] of [["staging", "production"], ["production", "staging"]]) {
    const binding = reviewedPublicDeployments[environment];
    const config = { apiBaseUrl: binding.apiOrigin, siteUrl: binding.siteOrigin, workspaceMode: "demo", environment };
    const publicFields = [binding.apiOrigin, binding.siteOrigin, ...Object.values(binding.cognito), binding.callbackUrl];
    await fixture(async (directory) => {
      await writeFile(path.join(directory, "index.html"), binding.siteOrigin);
      const asset = path.join(directory, "assets/app.js");
      await writeFile(asset, JSON.stringify(publicFields));
      await assert.rejects(verifyPublicationBuild(directory, config), /redirect missing/);
      await writeFile(asset, JSON.stringify([...publicFields, binding.logoutUrl]));
      await assert.rejects(verifyPublicationBuild(directory, config), /Runtime signup capability evidence missing/);
      await writeFile(asset, JSON.stringify([...publicFields, binding.logoutUrl, ...runtimeRegistration]));
      const receipt = await verifyPublicationBuild(directory, config);
      assert.equal(receipt.publishable, true);
      assert.equal(receipt.compiled_registration_default, "CLOSED");
      assert.equal(receipt.runtime_registration_capability, "bundle_markers_present");
      assert.equal(receipt.live_backend_registration, "UNVERIFIED");
      assert.equal(receipt.live_cognito_admission, "UNVERIFIED");
      assert.equal(receipt.owner_authorized, false);
      const open = { ...reviewedPublicDeployments, [environment]: { ...binding, selfRegistrationEnabled: true } };
      await assert.rejects(verifyHostedBuildFixture(directory, config, open), /registration closed/);
      await writeFile(asset, JSON.stringify([...publicFields, binding.logoutUrl, reviewedPublicDeployments[other].apiOrigin]));
      await assert.rejects(verifyPublicationBuild(directory, config), new RegExp(`contains ${other} identity`));
    });
  }
});

test("isolated fictional production artifact checks provider and rejects staging identity or missing metadata", async () => {
  await fixture(async (directory) => {
    const options = { apiBaseUrl: fictionalProduction.apiOrigin, siteUrl: fictionalProduction.siteOrigin, workspaceMode: "demo", environment: "production" };
    const bindings = { staging: reviewedPublicDeployments.staging, production: fictionalProduction };
    await writeFile(path.join(directory, "index.html"), `<title>Fictional production fixture</title>${options.siteUrl}`);
    const body = JSON.stringify([options.apiBaseUrl, options.siteUrl, ...Object.values(fictionalProduction.cognito),
      fictionalProduction.callbackUrl, fictionalProduction.logoutUrl, ...runtimeRegistration]);
    await writeFile(path.join(directory, "assets/app.js"), body);
    assert.equal((await verifyHostedBuildFixture(directory, options, bindings)).publishable, false);
    await writeFile(path.join(directory, "assets/app.js"), body + reviewedPublicDeployments.staging.apiOrigin);
    await assert.rejects(verifyHostedBuildFixture(directory, options, bindings), /contains staging identity/);
    await writeFile(path.join(directory, "assets/app.js"), JSON.stringify([options.apiBaseUrl, options.siteUrl]));
    await assert.rejects(verifyHostedBuildFixture(directory, options, bindings), /provider metadata missing/);
  });
});

test("local endpoints, synthetic secret material and unresolved Vite placeholders fail without dumping bundles", async () => {
  await fixture(async (directory) => {
    for (const content of ['fetch("http://localhost:8000")', 'fetch("http://127.0.0.1:8000")',
      'AWS_SECRET_ACCESS_KEY=synthetic-private', '%VITE_API_BASE_URL%']) {
      await writeFile(path.join(directory, "assets/leak.js"), content);
      await assert.rejects(verifyHostedBuild(directory, publicConfig), /Forbidden material/);
    }
  });
});

test("private config files and source maps cannot be silently shipped", async () => {
  for (const name of [".env", "credentials", "assets/app.js.map"]) {
    await fixture(async (directory) => {
      await writeFile(path.join(directory, name), "synthetic fixture");
      await assert.rejects(verifyHostedBuild(directory, publicConfig), /Private configuration/);
    });
  }
});

test("a stale build cannot pass if its endpoint differs from branch configuration", async () => {
  await fixture(async (directory) => {
    await assert.rejects(verifyHostedBuild(directory, {
      ...publicConfig, apiBaseUrl: "https://other-example.execute-api.us-east-1.amazonaws.com",
    }), /Expected public API URL missing/);
  });
});

const production = reviewedPublicDeployments.production;
const canonicalPolicy = renderHostedHeaders("production");
const diagnostic = (result) => JSON.parse(result.status === 0 ? result.stdout : result.stderr).workspace_headers;

async function productionWorkspace(run, { gitContext = "checkout", binding = production } = {}) {
  await fixture(async (artifact) => {
    const root = path.join(artifact, "checkout");
    const frontend = path.join(root, "frontend");
    await mkdir(path.join(frontend, "scripts"), { recursive: true });
    await mkdir(path.join(frontend, "src"));
    for (const name of ["scripts/verify-hosted-build.mjs", "scripts/verify-workspace-headers.mjs", "src/publicDeploymentPolicy.mjs"]) {
      await copyFile(path.join(import.meta.dirname, "..", name), path.join(frontend, name));
    }
    const registry = JSON.parse(await readFile(path.join(import.meta.dirname, "../src/deployment-targets.json"), "utf8"));
    registry.targets.production = binding;
    await writeFile(path.join(frontend, "src/deployment-targets.json"), JSON.stringify(registry));
    await symlink(path.resolve(import.meta.dirname, "../node_modules"), path.join(frontend, "node_modules"),
      process.platform === "win32" ? "junction" : "dir");
    const git = (...args) => execFileSync("git", ["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid",
      "-c", "commit.gpgsign=false", ...args], { cwd: root, stdio: "pipe", encoding: "utf8" }).trim();
    if (gitContext === "checkout") {
      git("init", "-q");
      git("add", "--", "frontend/scripts", "frontend/src");
      git("commit", "-qm", "Publication fixture");
    } else if (gitContext === "parent") git("init", "-q", artifact);
    const dist = path.join(frontend, "dist");
    await mkdir(path.join(dist, "assets"), { recursive: true });
    await writeFile(path.join(dist, "index.html"), production.siteOrigin);
    const javascript = path.join(dist, "assets/app.js");
    await writeFile(javascript, JSON.stringify([production.apiOrigin, ...Object.values(production.cognito),
      production.callbackUrl, production.logoutUrl, ...runtimeRegistration]));
    const verify = () => spawnSync(process.execPath, ["scripts/verify-hosted-build.mjs", "--publication", "--environment", "production"], {
      cwd: frontend, encoding: "utf8", env: { ...process.env, VITE_PUBLIC_SITE_URL: production.siteOrigin,
        VITE_API_BASE_URL: production.apiOrigin, VITE_WORKSPACE_MODE: "demo" },
    });
    await run({ header: path.join(root, "customHttp.yml"), root, dist, git, verify });
  });
}

function rejectedWorkspace(result, expected) {
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  const parsed = JSON.parse(result.stderr);
  assert.equal(parsed.publishable, false);
  assert.equal(parsed.workspace_headers.result, expected);
  return parsed.workspace_headers;
}

test("production verifies the checkout and accepts an absent root or the exact workspace-only policy", async () => {
  await productionWorkspace(async ({ header, git, verify }) => {
    const absent = verify();
    assert.equal(absent.status, 0, absent.stderr);
    assert.equal(diagnostic(absent).result, "absent");
    assert.equal(diagnostic(absent).path_present, false);
    for (const content of [canonicalPolicy, JSON.stringify(load(canonicalPolicy))]) {
      await writeFile(header, content);
      const result = verify();
      assert.equal(result.status, 0, result.stderr);
      assert.ok(JSON.parse(result.stdout).publishable);
      const evidence = diagnostic(result);
      assert.equal(evidence.result, "approved_workspace_policy");
      assert.equal(evidence.commit, git("rev-parse", "HEAD"));
      assert.equal(evidence.path_present, true);
      assert.equal(evidence.policy_matches, true);
      assert.equal(evidence.tracked, false);
      assert.equal(evidence.in_index, false);
      assert.equal(evidence.file_type, "regular");
      assert.equal(evidence.actual_sha256 === evidence.expected_canonical_sha256, content === canonicalPolicy);
      const receipt = JSON.parse(result.stdout);
      const facts = publicationReceiptFacts(receipt);
      assert.equal(facts.workspace_headers.repository_root, undefined);
      assert.equal(facts.workspace_headers.commit, git("rev-parse", "HEAD"));
      assert.equal(facts.workspace_headers.actual_sha256, evidence.actual_sha256);
      assert.deepEqual(publicationReceiptFacts({ ...receipt, workspace_headers: { ...evidence, repository_root: "another-checkout" } }), facts);
    }
  });
});

test("the exact policy is still rejected when staged or committed, including a staged removal", async () => {
  await productionWorkspace(async ({ header, git, verify }) => {
    await writeFile(header, canonicalPolicy);
    git("add", "--", "customHttp.yml");
    assert.equal(rejectedWorkspace(verify(), "staged_root_header_policy").staged, true);
    git("commit", "-qm", "Tracked root override fixture");
    assert.equal(rejectedWorkspace(verify(), "tracked_root_header_policy").tracked, true);
    git("rm", "--", "customHttp.yml");
    assert.equal(rejectedWorkspace(verify(), "tracked_root_header_policy").path_present, false);
  });
});

test("production rejects incorrect or ambiguous workspace policies without printing contents", async (suite) => {
  const altered = (update) => {
    const policy = load(canonicalPolicy);
    const app = policy.applications[0];
    update(app.customHeaders[0].headers, app, policy);
    return JSON.stringify(policy);
  };
  const cases = {
    "staging policy": renderHostedHeaders("staging"),
    "API Gateway wildcard": canonicalPolicy.replace(production.apiOrigin, "https://*.execute-api.us-east-1.amazonaws.com"),
    "loopback origin": canonicalPolicy.replace(production.apiOrigin, "http://127.0.0.1:8000"),
    "unexpected external origin": canonicalPolicy.replace(production.apiOrigin, "https://external.example.invalid"),
    "missing header": altered((headers) => headers.shift()),
    "weakened CSP": canonicalPolicy.replace("frame-ancestors 'none'", "frame-ancestors *"),
    "extra application": altered((headers, app, policy) => policy.applications.push(app)),
    "extra rule": altered((headers, app) => app.customHeaders.push(app.customHeaders[0])),
    "extra rule field": altered((headers, app) => { app.customHeaders[0].unexpected = "synthetic-diagnostic-sentinel"; }),
    "duplicate header name": altered((headers) => headers.push(headers[0])),
    "duplicate YAML key": `${canonicalPolicy}applications: []\n`,
    "multiple YAML documents": `${canonicalPolicy}---\n${canonicalPolicy}`,
    "malformed YAML": "applications: [synthetic-diagnostic-sentinel",
    "explicit YAML anchor": canonicalPolicy.replace("applications:", "applications: &synthetic-diagnostic-sentinel"),
  };
  await productionWorkspace(async ({ header, verify }) => {
    for (const [name, content] of Object.entries(cases)) await suite.test(name, async () => {
      await writeFile(header, content);
      const result = verify();
      const reason = /YAML/.test(name) ? "malformed_workspace_policy" : "workspace_policy_mismatch";
      const evidence = rejectedWorkspace(result, reason);
      assert.match(evidence.actual_sha256, /^[a-f0-9]{64}$/);
      assert.ok(!result.stderr.includes("synthetic-diagnostic-sentinel"));
    });
  });
});

test("production rejects directory and symbolic-link substitutions before reading", async () => {
  await productionWorkspace(async ({ header, root, verify }) => {
    await mkdir(header);
    assert.equal(rejectedWorkspace(verify(), "unexpected_workspace_file_type").file_type, "directory");
    await rmdir(header);
    const target = path.join(root, "ordinary-directory");
    await mkdir(target);
    await symlink(target, header, process.platform === "win32" ? "junction" : "dir");
    const evidence = rejectedWorkspace(verify(), "unexpected_workspace_file_type");
    assert.equal(evidence.file_type, "symlink");
    assert.equal(evidence.actual_sha256, null);
  });
});

test("production requires the actual repository root and an established Git context", async () => {
  await productionWorkspace(({ verify }) => {
    rejectedWorkspace(verify(), "wrong_repository_root");
  }, { gitContext: "parent" });
  await productionWorkspace(({ verify }) => {
    rejectedWorkspace(verify(), "unverifiable_git_context");
  }, { gitContext: "absent" });
});

test("the production CLI still rejects an unbound target, open registration and unsafe build artifacts", async () => {
  await productionWorkspace(({ verify }) => {
    const result = verify();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Publication target remains unbound/);
  }, { binding: null });
  await productionWorkspace(({ verify }) => {
    const result = verify();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /candidate must keep registration closed/);
  }, { binding: { ...production, selfRegistrationEnabled: true } });
  await productionWorkspace(async ({ dist, verify }) => {
    const extra = path.join(dist, "assets/extra.js");
    for (const [contents, message] of [[reviewedPublicDeployments.staging.apiOrigin, /contains staging identity/],
      ["https://localhost:8000/", /Forbidden material/], ["AWS_SECRET_ACCESS_KEY=synthetic-private", /Forbidden material/]]) {
      await writeFile(extra, contents);
      const result = verify();
      assert.equal(result.status, 1);
      assert.match(result.stderr, message);
    }
  });
});

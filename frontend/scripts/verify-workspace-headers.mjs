import { Buffer } from "node:buffer";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { constants } from "node:fs";
import { lstat, open, realpath } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { isDeepStrictEqual, TextDecoder } from "node:util";
import { FAILSAFE_SCHEMA, load } from "js-yaml";
import { renderHostedHeaders } from "../src/publicDeploymentPolicy.mjs";

const headerName = "customHttp.yml";
const maximumBytes = 25_000;
const utf8 = new TextDecoder("utf-8", { fatal: true });

export class WorkspaceHeaderError extends Error {
  constructor(result, evidence) {
    super(`Production workspace headers: ${result}`);
    this.evidence = { ...evidence, result };
  }
}

function hash(data) {
  return createHash("sha256").update(data).digest("hex");
}

function parsePolicy(text) {
  // The reviewed data needs no anchors, explicit tags, or YAML directives.
  if (/[&!%]/.test(text)) throw new Error("Unsupported YAML syntax");
  return load(text, {
    schema: FAILSAFE_SCHEMA,
    maxDepth: 12,
    onWarning: () => { throw new Error("Ambiguous YAML"); },
  });
}

function sameFile(original, current) {
  return current.isFile() && current.nlink === 1 && original.dev === current.dev && original.ino === current.ino &&
    original.size === current.size && original.mtimeMs === current.mtimeMs && original.ctimeMs === current.ctimeMs;
}

export async function verifyWorkspaceHeaders(root) {
  const expected = renderHostedHeaders("production");
  const evidence = { repository_root: root, commit: null, path_present: null, tracked: null, in_index: null, staged: null,
    file_type: null, size_bytes: null, actual_sha256: null, expected_canonical_sha256: hash(expected), policy_matches: null };
  const reject = (reason) => { throw new WorkspaceHeaderError(reason, evidence); };
  // Locate the actual checkout and index without inherited Git path/config overrides.
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.toUpperCase().startsWith("GIT_")));
  const git = (...args) => execFileSync("git", ["--no-replace-objects", ...args], {
    cwd: root, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 10_000,
  });
  try {
    evidence.repository_root = await realpath(root);
    const gitRoot = await realpath(git("rev-parse", "--show-toplevel").replace(/\r?\n$/, ""));
    if (gitRoot !== evidence.repository_root) reject("wrong_repository_root");
    const commit = git("rev-parse", "--verify", "HEAD^{commit}").trim();
    if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(commit)) reject("unverifiable_git_context");
    evidence.commit = commit;
    evidence.tracked = git("ls-tree", "-z", "--name-only", commit).split("\0")
      .some((name) => name.toLowerCase() === headerName.toLowerCase());
    evidence.in_index = git("ls-files", "--cached", "-z", "--", `:(top,icase,literal)${headerName}`).length > 0;
    evidence.staged = !evidence.tracked && evidence.in_index;
  } catch (error) {
    if (error instanceof WorkspaceHeaderError) throw error;
    reject("unverifiable_git_context");
  }

  const file = path.join(evidence.repository_root, headerName);
  let stat;
  try {
    stat = await lstat(file);
    evidence.path_present = true;
    evidence.size_bytes = stat.size;
    evidence.file_type = stat.isSymbolicLink() ? "symlink" : stat.isDirectory() ? "directory" : stat.isFile() ? "regular" : "other";
  } catch (error) {
    if (error.code !== "ENOENT") reject("unreadable_workspace_policy");
    evidence.path_present = false;
  }
  if (evidence.tracked) reject("tracked_root_header_policy");
  if (evidence.in_index) reject("staged_root_header_policy");
  if (!evidence.path_present) return { ...evidence, result: "absent" };
  if (!stat.isFile() || stat.nlink !== 1) reject("unexpected_workspace_file_type");
  if (stat.size < 1 || stat.size > maximumBytes) reject("invalid_workspace_policy_size");

  const buffer = Buffer.alloc(stat.size);
  try {
    const handle = await open(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
      if (!sameFile(stat, await handle.stat())) reject("workspace_policy_changed");
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
      if (bytesRead !== stat.size || !sameFile(stat, await lstat(file))) reject("workspace_policy_changed");
    } finally {
      await handle.close();
    }
  } catch (error) {
    if (error instanceof WorkspaceHeaderError) throw error;
    reject("unreadable_workspace_policy");
  }

  evidence.actual_sha256 = hash(buffer);
  let policy;
  try {
    policy = parsePolicy(utf8.decode(buffer));
  } catch {
    reject("malformed_workspace_policy");
  }
  evidence.policy_matches = isDeepStrictEqual(policy, parsePolicy(expected));
  if (!evidence.policy_matches) reject("workspace_policy_mismatch");
  return { ...evidence, result: "approved_workspace_policy" };
}

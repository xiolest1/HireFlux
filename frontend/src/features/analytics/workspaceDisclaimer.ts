import type { AdapterWorkspace } from "../../auth/sessionAdapters";

export function workspaceAnalyticsDisclaimer(
  identityKind: AdapterWorkspace["identityKind"] | undefined,
  demoDisclaimer: string,
) {
  if (identityKind === "DEMO") return demoDisclaimer;
  const records = identityKind === "PERSISTENT" ? "your private workspace records" : "this workspace’s records";
  return `These analytics describe ${records}. They do not predict career outcomes. Rate-based Search Health signals require meaningful sample sizes.`;
}

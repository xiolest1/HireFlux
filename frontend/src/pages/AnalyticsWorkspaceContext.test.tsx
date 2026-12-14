import { act, screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { expect, it } from "vitest";
import { createDemoAdapter, type AdapterWorkspace } from "../auth/sessionAdapters";
import { makeAnalytics } from "../test/fixtures";
import { renderApp } from "../test/renderApp";
import { API_ORIGIN, server } from "../test/server";

it("renders workspace-specific Analytics copy and clears it while switching identities", async () => {
  const demoDisclaimer = "These analytics describe this fictional Demo workspace.";
  const analytics = { ...makeAnalytics("90d"), disclaimer: demoDisclaimer };
  let releasePersonalAnalytics!: () => void;
  const personalReady = new Promise<void>((resolve) => { releasePersonalAnalytics = resolve; });
  server.use(http.get(`${API_ORIGIN}/api/v1/analytics`, async ({ request }) => {
    if (request.headers.get("authorization") === "Bearer synthetic-personal-test") await personalReady;
    return HttpResponse.json(analytics);
  }));
  const personal: AdapterWorkspace = {
    lifetime: "durable", identityKind: "PERSISTENT", authorization: "Bearer synthetic-personal-test",
  };
  const { controller } = renderApp("/analytics", {
    adapter: { ...createDemoAdapter(), activate: async () => personal },
  });
  const footer = await screen.findByRole("region", { name: "Analytics context" });
  expect(within(footer).getByText(demoDisclaimer)).toBeVisible();
  expect(screen.getByRole("heading", { name: /^Analytics$/ })).toBeVisible();

  await act(async () => { await controller.activate(true); });
  expect(await screen.findByRole("status", { name: "Calculating workspace analytics" })).toBeVisible();
  expect(screen.queryByText(demoDisclaimer)).not.toBeInTheDocument();
  await act(async () => releasePersonalAnalytics());

  const personalFooter = await screen.findByRole("region", { name: "Analytics context" });
  expect(within(personalFooter).getByText(/describe your private workspace records/)).toBeVisible();
  expect(within(personalFooter).queryByText(/demo workspace/i)).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /^Analytics$/ })).toBeVisible();
});

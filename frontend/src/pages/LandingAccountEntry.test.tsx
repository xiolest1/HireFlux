import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AuthConfiguration } from "../api/authConfiguration";
import { createQueryClient } from "../app/queryClient";
import { WorkspaceSessionController } from "../auth/workspaceSessionController";
import { STAGING_COGNITO_ORIGIN } from "../securityHeaders";
import { renderApp } from "../test/renderApp";
import { getDemoSession } from "../auth/sessionStore";

const configuration: AuthConfiguration = {
  version: 1, environment: "test", capabilities: ["demo", "cognito"],
  account_data_policy: "local_development", account_management_enabled: true,
  cognito: { issuer: "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_TESTONLY", client_id: "testonlypublicclient",
    domain: STAGING_COGNITO_ORIGIN, scopes: ["openid", "email", "profile"], self_registration_enabled: true },
};
afterEach(() => vi.unstubAllEnvs());

function landing(enabled: boolean | (() => boolean) = true, unavailable = false, readyDemo = false) {
  vi.stubEnv("VITE_WORKSPACE_MODE", "demo");
  const navigate = vi.fn();
  const controller = new WorkspaceSessionController(undefined, createQueryClient, {
    loadConfiguration: async () => {
      if (unavailable) throw new Error("Synthetic configuration failure");
      return { ...configuration, cognito: { ...configuration.cognito!, self_registration_enabled: typeof enabled === "function" ? enabled() : enabled } };
    },
    navigateExternal: navigate,
  });
  return { ...renderApp("/", { withSession: readyDemo, controller }), navigate };
}

describe("integrated account and demo landing entry", () => {
  it("keeps demo primary, signup secondary and Sign In in the header", async () => {
    const { user, navigate } = landing();
    const signup = await screen.findByRole("button", { name: "Create Account" });
    const demo = screen.getAllByRole("button", { name: "Explore the Demo" })[0];
    expect(demo).toHaveClass("bg-accent");
    expect(signup).toHaveClass("bg-surface-raised");
    expect(within(screen.getByRole("banner")).getByRole("button", { name: "Sign In" })).toBeVisible();
    expect(screen.getByText(/Demo records stay in their temporary workspace/)).toBeVisible();
    expect(screen.getByText("Personal Account privacy and support")).toBeVisible();
    await user.click(signup);
    await waitFor(() => expect(navigate).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(STAGING_COGNITO_ORIGIN + "/signup?")));
  });

  it("keeps header Sign In available when registration is closed", async () => {
    const { user, navigate } = landing(false);
    const button = await screen.findByRole("button", { name: "Sign In" });
    expect(screen.queryByRole("button", { name: "Create Account" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Explore the Demo" })[0]).toBeEnabled();
    button.focus(); expect(button).toHaveFocus();
    await user.keyboard("{Enter}");
    await waitFor(() => expect(navigate).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(STAGING_COGNITO_ORIGIN + "/oauth2/authorize?")));
  });

  it("updates signup on window focus while leaving Demo and Sign In available", async () => {
    let enabled = true;
    const { controller } = landing(() => enabled);
    expect(await screen.findByRole("button", { name: "Create Account" })).toBeVisible();
    const scope = controller.getSnapshot().scope;
    enabled = false;
    fireEvent.focus(window);
    expect(await screen.findByText(/Account registration is closed/)).toBeVisible();
    expect(screen.queryByRole("button", { name: "Create Account" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign In" })).toBeEnabled();
    expect(screen.getAllByRole("button", { name: "Explore the Demo" })[0]).toBeEnabled();
    enabled = true;
    fireEvent.focus(window);
    expect(await screen.findByRole("button", { name: "Create Account" })).toBeVisible();
    expect(scope.isCurrent()).toBe(true);
  });

  it("disables both Demo and account entry on unverified configuration while keeping retry", async () => {
    landing(false, true);
    await waitFor(() => expect(screen.getByRole("region", { name: "Account configuration unavailable" })).toBeVisible());
    expect(screen.queryByRole("button", { name: "Create Account" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Sign In" })).not.toBeInTheDocument();
    for (const button of screen.getAllByRole("button", { name: "Explore the Demo" })) expect(button).toBeDisabled();
    expect(screen.getByRole("button", { name: "Retry account configuration" })).toBeEnabled();
  });

  it("keeps a ready demo clear and clears its cache before switching to signup", async () => {
    const { user, controller, navigate } = landing(true, false, true);
    expect((await screen.findAllByRole("button", { name: "Continue Demo" }))[0]).toBeVisible();
    const prior = controller.getSnapshot();
    prior.queryClient.setQueryData(["demo-only-fixture"], { fictional: true });
    expect(getDemoSession()).not.toBeNull();
    await user.click(screen.getByRole("button", { name: "Create Account" }));
    expect(prior.scope.isCurrent()).toBe(false);
    expect(prior.queryClient.getQueryCache().getAll()).toHaveLength(0);
    expect(getDemoSession()).toBeNull();
    await waitFor(() => expect(navigate).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(STAGING_COGNITO_ORIGIN + "/signup?")));
  });
});

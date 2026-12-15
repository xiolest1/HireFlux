import { ArrowRight, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useWorkspaceSession } from "../auth/workspaceSessionContext";
import { safeWorkspaceReturnPath } from "../auth/workspaceReturnPath";
import { Button } from "../components/ui/Button";
import { ErrorPanel } from "../components/ui/Feedback";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { ProductBenefitsSection } from "../features/landing/benefits/ProductBenefitsSection";
import { ConnectedStory } from "../features/landing/ConnectedStory";
import { DemoDisclosure } from "../features/landing/DemoDisclosure";
import { HeroApplicationStory, LandingReveal } from "../features/landing/LandingProductStory";
import { LandingViewportReveal } from "../features/landing/LandingViewportReveal";
import { PersonalAccountDisclosure } from "../features/landing/PersonalAccountDisclosure";
import { QuietCoda } from "../features/landing/QuietCoda";
import { useHeroMotionSession } from "../features/landing/useHeroMotionSession";
import type { ConnectedClosingOwner } from "../features/landing/connectedClosingGeometry";

interface LandingLocationState {
  from?: string;
  reason?: "required" | "expired";
}

function locationState(value: unknown): LandingLocationState {
  if (!value || typeof value !== "object") return {};
  const state = value as Record<string, unknown>;
  const candidatePath = typeof state.from === "string" ? state.from : undefined;
  const requestedPath = safeWorkspaceReturnPath(candidatePath);
  return { from: requestedPath, reason: state.reason === "required" || state.reason === "expired" ? state.reason : undefined };
}

export function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, controller } = useWorkspaceSession();
  const isCreating = ["activating", "bootstrapping", "authenticating", "callback", "restoring", "signing-out"].includes(state.status);
  const error = state.status === "error" ? state.error : undefined;
  const localMode = import.meta.env.DEV && controller.adapterId === "local";
  const configurationBlocked = controller.adapterId === undefined;
  const persistent = state.status === "ready" && state.workspace.identityKind === "PERSISTENT";
  const signupAvailability = useSyncExternalStore(controller.subscribeSignupAvailability, controller.getSignupAvailability);
  const registrationAvailable = signupAvailability === "open";
  const routeState = locationState(location.state);
  const [actionOrigin, setActionOrigin] = useState<"hero" | "coda" | null>(null);
  const closingOwnerRef = useRef<ConnectedClosingOwner | null>(null);
  const [codaEntryReady, setCodaEntryReady] = useState(false);
  const registerClosingOwner = useCallback((owner: ConnectedClosingOwner | null) => {
    closingOwnerRef.current = owner;
  }, []);
  useEffect(() => {
    const refresh = () => { void controller.refreshSignupAvailability(); };
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [controller]);
  const {
    currentReducedMotion,
    heroMotionEligible,
    heroMotionActive,
  } = useHeroMotionSession();

  const actionLabel = configurationBlocked ? "Workspace unavailable" : isCreating
    ? "Preparing your workspace…"
    : state.status === "ready"
      ? localMode ? "Continue local workspace" : state.workspace.identityKind === "PERSISTENT" ? "Return to workspace" : "Continue Demo"
      : localMode ? "Open local durable workspace"
      : "Explore the Demo";

  async function enterDemo(origin: "hero" | "coda") {
    setActionOrigin(origin);
    if (state.status === "ready") {
      navigate(routeState.from ?? "/dashboard");
      return;
    }
    try {
      const ready = localMode ? await controller.activate() : await controller.activateDemo();
      ready.scope.assertCurrent();
      navigate(routeState.from ?? "/dashboard", { replace: true });
    } catch {
      return;
    }
  }

  async function enterAccount(signup = false) {
    const confirmDiscard = () => window.confirm("Discard unsaved changes and continue to account sign-in? Saved data stays on the server.");
    if (!signup && controller.hasUnsavedChanges && !confirmDiscard()) return;
    setActionOrigin("hero");
    try {
      if (signup) await controller.beginSignUp(routeState.from ?? "/dashboard", { confirmDiscard });
      else await controller.beginSignIn(routeState.from ?? "/dashboard", { discard: true });
    } catch { /* Controller exposes a privacy-safe error. */ }
  }

  async function switchToDemo() {
    if (controller.hasUnsavedChanges && !window.confirm("Discard unsaved changes and switch to a fictional demo?")) return;
    try {
      const ready = await controller.activateDemo({ discard: true });
      ready.scope.assertCurrent(); navigate("/dashboard");
    } catch { /* Explicit demo entry uses the existing recovery UI. */ }
  }

  const notice = state.status === "expired" && state.reason === "invalidated"
    ? "Your workspace session ended. Sign in again or explicitly choose a demo to continue."
    : routeState.reason === "expired" || state.status === "expired"
    ? controller.adapterId === "cognito" ? "Your account session ended. Sign in again; saved workspace data is preserved." : "Your previous demo workspace expired. Start a fresh one to keep exploring."
    : routeState.reason === "required"
      ? localMode ? "Open the local development workspace to explore the page." : controller.accountEntryAvailable ? "Choose a demo or sign in to open this page." : "Start a demo workspace to explore the page."
      : null;

  return (
    <div className="min-h-screen bg-canvas text-ink dark:bg-slate-950 dark:text-slate-50">
      <a href="#landing-main" className="fixed left-4 top-4 z-50 -translate-y-24 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white focus:translate-y-0">Skip to content</a>
      <header className="relative z-20 border-b border-line bg-surface/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" data-landing-clip-check>
          <div className="flex min-w-0 items-center gap-3 font-bold tracking-tight"><span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-brand-700 text-sm font-black text-white shadow-lg shadow-cyan-950/10">HF</span><span className="truncate">HireFlux</span></div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">{!localMode && controller.accountEntryAvailable && !persistent ? <Button variant="ghost" disabled={isCreating} onClick={() => void enterAccount()}>Sign In</Button> : null}<span className="hidden rounded-full border border-line bg-surface-raised px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted dark:border-slate-700 dark:bg-slate-900 sm:inline-flex">{localMode ? "Local development workspace" : persistent ? "Personal workspace" : controller.accountEntryAvailable ? "Demo & personal workspaces" : "Demo workspace"}</span><ThemeToggle /></div>
        </div>
      </header>

      <main id="landing-main">
        <section
          className="relative isolate overflow-x-clip"
          data-hero-motion={heroMotionActive ? "active" : "settled"}
          data-hero-motion-eligible={heroMotionEligible ? "true" : "false"}
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_12%,rgba(34,211,238,0.08),transparent_28rem),radial-gradient(circle_at_82%_4%,rgba(139,92,246,0.07),transparent_30rem)] dark:bg-[radial-gradient(circle_at_16%_12%,rgba(34,211,238,0.12),transparent_28rem),radial-gradient(circle_at_82%_4%,rgba(139,92,246,0.13),transparent_30rem)]" />
          <div className="mx-auto grid max-w-7xl min-w-0 gap-12 px-4 py-14 sm:px-6 sm:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14 lg:px-8 lg:py-28">
            <div className="min-w-0" data-landing-clip-check>
              <p className="hf-hero-enter hf-hero-enter-eyebrow inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-line bg-surface-raised px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.11em] text-accent-strong shadow-sm backdrop-blur dark:border-cyan-900 dark:bg-slate-900/70 sm:text-xs sm:tracking-[0.16em]" data-hero-entrance="eyebrow"><Sparkles aria-hidden="true" className="size-3.5 shrink-0" />A focused job-search workspace</p>
              <h1 className="hf-hero-enter hf-hero-enter-headline mt-6 max-w-3xl text-4xl font-black tracking-[-0.045em] text-slate-950 sm:text-6xl sm:leading-[1.03] dark:text-white" data-hero-entrance="headline">Keep every opportunity connected to what comes next.</h1>
              <p className="hf-hero-enter hf-hero-enter-support mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300" data-hero-entrance="support">Keep each opportunity’s context intact and turn its history into a clear next action. Explore a fictional demo without an account, or sign in to your own saved workspace.</p>

              {notice ? <div className="mt-7 max-w-xl rounded-xl border border-line border-l-4 border-l-warning bg-warning-soft px-4 py-3 text-sm font-medium text-warning" role="status">{notice}</div> : null}
              {error && actionOrigin !== "coda" ? <div className="mt-7 max-w-xl"><ErrorPanel compact title={localMode ? "Local workspace could not be prepared" : state.status === "error" && ["account", "account-bootstrap", "logout"].includes(state.operation) ? "Account access could not be completed" : "Demo workspace could not be prepared"} error={error} /></div> : null}

              <div className="hf-hero-enter hf-hero-enter-cta mt-8 flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-center" data-hero-entrance="cta">
                <Button className="group min-w-48 gap-2 shadow-lg shadow-cyan-950/10" aria-busy={isCreating || undefined} disabled={isCreating || configurationBlocked || (!localMode && state.status !== "ready" && !controller.demoEntryAvailable)} onClick={() => void enterDemo("hero")}>{actionLabel}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" /></Button>
                {registrationAvailable && !persistent ? <Button variant="secondary" disabled={isCreating} onClick={() => void enterAccount(true)}>Create Account</Button> : null}
              </div>
              <div className="mt-3">
                {localMode || persistent ? <p className="text-sm leading-6 text-ink-muted">{localMode ? "Development only · Fixed backend identity · Durable data · No real sign-in" : "Return to your saved records and preferences."}</p> : <DemoDisclosure />}
              </div>
              {isCreating && controller.adapterId === "cognito" ? <p role="status" className="mt-3 text-sm text-ink-muted">Opening secure account access…</p> : null}
              {!localMode && controller.accountEntryAvailable ? <section aria-label="Account access" className="mt-6 max-w-xl space-y-3">
                {persistent && controller.demoEntryAvailable ? <Button variant="secondary" disabled={isCreating} onClick={() => void switchToDemo()}>Try Demo</Button> : null}
                <p className="text-sm text-ink-muted">{registrationAvailable ? "Create a private workspace with records saved across sign-outs. Demo records stay in their temporary workspace." : signupAvailability === "closed" ? "Account registration is closed. Existing accounts can sign in or recover their password through Cognito." : "Account registration is unavailable. Existing accounts can still sign in."}</p>
                <PersonalAccountDisclosure />
                {controller.authenticationConfiguration?.account_data_policy === "disposable_staging" ? <p role="note" className="rounded-lg border border-line p-3 text-sm">Supervised staging evaluation only. Use fictional application data. Accounts retain records across sign-outs, but the staging database is disposable and does not guarantee backup or recovery.</p> : null}
              </section> : null}
              {controller.authenticationConfigurationError ? <section className="mt-6 max-w-xl space-y-3" aria-label="Account configuration unavailable"><p role="status">Workspace configuration could not be loaded. Demo and account entry are disabled until it is verified.</p><Button variant="secondary" onClick={() => void controller.retryAuthenticationConfiguration()}>Retry account configuration</Button></section> : null}
            </div>
            <div className="hf-hero-enter hf-hero-enter-visual min-w-0" data-hero-entrance="visual">
              <HeroApplicationStory
                reducedMotion={currentReducedMotion}
                motionEligible={heroMotionEligible}
              />
            </div>
          </div>
        </section>

        <ProductBenefitsSection />

        <LandingReveal className="hf-scroll-story-reveal">
          <section aria-labelledby="proof-title">
            <div className="mx-auto max-w-[90rem] min-w-0 px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
              <LandingViewportReveal className="max-w-2xl"><div data-landing-clip-check><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">Connected workspace</p><h2 id="proof-title" className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">The workspace adapts around your search.</h2><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Follow one opportunity through the search while the bigger picture stays connected.</p></div></LandingViewportReveal>
            </div>
            <div data-connected-closing-track onFocusCapture={(event) => {
              if (event.target instanceof HTMLElement && event.target.closest("[data-quiet-coda]")) {
                closingOwnerRef.current?.finishForCodaFocus(event.target);
              }
            }}>
              <div className="mx-auto flow-root max-w-[90rem] min-w-0 px-4 pb-16 sm:px-6 lg:px-8" data-connected-body>
                <ConnectedStory onClosingOwnerChange={registerClosingOwner} onCodaEntryReadyChange={setCodaEntryReady} />
              </div>
              <div data-connected-coda-flow>
                <LandingViewportReveal className="hf-post-story-reveal" normalEntryReady={codaEntryReady}>
                  <QuietCoda
                    localDevelopment={localMode}
                    disabled={configurationBlocked || (!localMode && state.status !== "ready" && !controller.demoEntryAvailable)}
                    actionLabel={actionLabel}
                    error={actionOrigin === "coda" ? error : null}
                    isCreating={isCreating}
                    onAction={() => void enterDemo("coda")}
                  />
                </LandingViewportReveal>
              </div>
            </div>
          </section>
        </LandingReveal>
      </main>

      <footer className="mx-auto flex max-w-7xl min-w-0 flex-col gap-2 border-t border-line px-4 py-8 text-sm text-ink-muted dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8" data-landing-clip-check><p>HireFlux · Your job-search workspace</p><p>Demo workspaces expire after 24 hours. Account records stay across sign-outs.</p></footer>
    </div>
  );
}

import type { PublicCognitoConfiguration } from "../api/authConfiguration";
import { ApiError } from "../api/client";
import type { SessionScope } from "./sessionGeneration";

export function registrationUnavailable() {
  return new ApiError("ACCOUNT_REGISTRATION_CLOSED", "Account registration is unavailable. You can still sign in to an existing account.");
}

export function expiredSignupDecision() {
  return new ApiError("OAUTH_SIGNUP_DECISION_EXPIRED", "Account registration must be checked again before continuing.");
}

/** One provider transaction authorized by one fresh, trusted OPEN observation. */
export class SignupDecision {
  static readonly lifetimeMs = 10_000;
  private used = false;
  private finished = false;

  constructor(
    private readonly scope: SessionScope,
    private readonly provider: PublicCognitoConfiguration,
    private readonly isCurrent: () => boolean,
    private readonly expiresAt = performance.now() + SignupDecision.lifetimeMs,
  ) {}

  assertCurrent(scope: SessionScope, provider: PublicCognitoConfiguration): void {
    scope.assertCurrent();
    if (this.finished || scope !== this.scope || provider !== this.provider || !this.isCurrent() || performance.now() >= this.expiresAt) {
      throw expiredSignupDecision();
    }
  }

  assertUnused(scope: SessionScope, provider: PublicCognitoConfiguration): void {
    this.assertCurrent(scope, provider);
    if (this.used) throw registrationUnavailable();
  }

  consume(scope: SessionScope, provider: PublicCognitoConfiguration): void {
    this.assertUnused(scope, provider);
    this.used = true;
  }

  finish(): void { this.finished = true; }

  assertDestination(url: string, callback: string): void {
    const invalid = () => new ApiError("OAUTH_SESSION_INVALID", "The account provider could not be verified. Start sign-in again.");
    let destination: URL;
    try { destination = new URL(url); } catch { throw invalid(); }
    const expectedParameters = {
      client_id: this.provider.client_id, redirect_uri: callback,
      scope: this.provider.scopes.join(" "), response_type: "code",
    };
    if (!this.used || destination.origin !== this.provider.domain || destination.pathname !== "/signup" ||
        destination.username || destination.password || destination.hash ||
        Object.entries(expectedParameters).some(([name, value]) => {
          const values = destination.searchParams.getAll(name);
          return values.length !== 1 || values[0] !== value;
        })) {
      throw invalid();
    }
  }
}

export function PersonalAccountDisclosure() {
  return (
    <details className="rounded-lg border border-line bg-surface-raised px-3 text-sm text-ink-muted">
      <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-ink focus-visible:outline focus-visible:outline-2">
        Personal Account privacy and support
      </summary>
      <div className="space-y-3 pb-3">
        <p>
          Amazon Cognito handles sign-in, your email address, email verification and password recovery.
          HireFlux uses your verified account identity to keep your applications, interviews, notes,
          preferences and related activity in your private workspace.
        </p>
        <p>
          Your records stay across sign-outs. Archived applications remain part of your workspace
          history. Settings provides application CSV export and a full account data export.
          Full export and account deletion require recent sign-in.
        </p>
        <p>
          Account deletion removes the live workspace and finalizes the sign-in identity.
          Backup and operational log copies follow their own retention schedules and may remain
          temporarily. Downloaded copies stay with whoever saved them.
        </p>
        <p>
          Enter only what you need to manage your job search. Keep passwords, confirmation codes,
          government identifiers and confidential third-party records out of HireFlux fields.
        </p>
        <p>
          For private account or security support, email{" "}
          <a className="font-semibold text-accent underline" href="mailto:hireflux.support@proton.me">
            hireflux.support@proton.me
          </a>
          . Include only what is needed to describe the issue. Keep passwords, verification codes and
          workspace exports out of support messages.
        </p>
      </div>
    </details>
  );
}

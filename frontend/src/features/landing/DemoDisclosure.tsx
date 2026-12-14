export function DemoDisclosure() {
  return (
    <div className="max-w-xl space-y-2 text-sm leading-6 text-ink-muted dark:text-slate-400">
      <p>
        <span>No sign-up. The temporary demo starts with fictional data.</span>{" "}
        Use it to explore HireFlux. Do not enter real, confidential or sensitive personal information.
        Sessions last up to 24 hours. Admission limits can pause new sessions.
      </p>
      <details>
        <summary className="min-h-11 w-fit cursor-pointer rounded-md py-2 font-semibold text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus">
          Demo privacy and data retention
        </summary>
        <div className="space-y-2 pb-2">
          <p>HireFlux processes the job-search records you enter. Your browser keeps the temporary access token in session storage. Operational logs record request metadata to help diagnose service problems.</p>
          <p>Access ends when the session expires. Temporary workspace records are marked for automatic cleanup. Stored records, backups and operational logs may remain after access ends and follow their own retention schedules.</p>
          <p>Demo Settings offers CSV export of application records. Account export and account deletion apply to Personal Accounts. Save any Demo records you want to keep before the session expires.</p>
          <p>For general questions or feedback, use the <a className="font-semibold text-accent underline" href="https://github.com/xiolest1/HireFlux/issues">public HireFlux issue tracker</a>. Keep personal information and private records out of public posts.</p>
        </div>
      </details>
    </div>
  );
}

import dashboard from "@/data/dashboard.json";

type Status = "working" | "idle" | "waiting";

export default function Page() {
  const { current, queue, recurring, activity } = dashboard;

  const statusColor: Record<Status, string> = {
    working: "bg-emerald-400",
    idle: "bg-slate-500",
    waiting: "bg-amber-400"
  };

  const statusLabel: Record<Status, string> = {
    working: "Working",
    idle: "Idle",
    waiting: "Waiting on erf"
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Andrea&apos;s WorkyHQ Dashboard
            </h1>
            <p className="text-sm text-slate-400">
              Live view of what I&apos;m working on, what&apos;s queued, and recurring tasks.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5 text-xs">
              <span
                className={`h-2.5 w-2.5 rounded-full ${statusColor[current.status as Status]} ${
                  current.status === "working" ? "animate-pulse" : ""
                }`}
              />
              <span className="font-medium uppercase tracking-wide text-slate-200">
                {statusLabel[current.status as Status]}
              </span>
            </div>
            <div className="hidden text-xs text-slate-400 sm:block">
              Last updated: {current.lastUpdated}
            </div>
          </div>
        </header>

        {/* Current task */}
        <section className="grid gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:grid-cols-[2fr,1fr] sm:p-5">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Currently working on
            </div>
            <div className="text-lg font-medium text-slate-50">{current.task}</div>
            <p className="text-sm text-slate-300">{current.description}</p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Estimated window</span>
            </div>
            <div className="rounded-lg bg-slate-950/70 px-3 py-2.5">
              <div className="text-slate-200">
                {current.estimatedStart}  {current.estimatedEnd}
              </div>
              {current.blockedReason && (
                <p className="mt-2 text-xs text-amber-400">
                  Blocked: {current.blockedReason}
                </p>
              )}
            </div>
          </div>
        </section>

        <div className="grid gap-4 lg:grid-cols-[1.4fr,1.2fr]">
          {/* Queue */}
          <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
                  Queued Tasks
                </h2>
                <p className="text-xs text-slate-500">
                  What I&apos;ll work on next and rough start times.
                </p>
              </div>
              <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                {queue.length} in queue
              </span>
            </div>
            <div className="space-y-2">
              {queue.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium text-slate-100">
                          {item.title}
                        </div>
                        {item.recurring && (
                          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                            Recurring
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-right">
                      <span className="text-[11px] uppercase tracking-wide text-slate-500">
                        Est. start
                      </span>
                      <span className="text-xs text-slate-200">
                        {item.estimatedStart}
                      </span>
                      {item.estimatedEnd && (
                        <span className="text-[11px] text-slate-400">
                           {item.estimatedEnd}
                        </span>
                      )}
                    </div>
                  </div>
                  {item.dependencies && item.dependencies.length > 0 && (
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      Waiting on: {item.dependencies.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Recurring */}
          <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
                  Recurring Tasks
                </h2>
                <p className="text-xs text-slate-500">
                  Things I do for you on a schedule.
                </p>
              </div>
            </div>
            <div className="space-y-2">
              {recurring.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium text-slate-100">
                        {item.name}
                      </div>
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                        {item.cadence}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-right text-[11px] text-slate-400">
                    <span>Next: {item.nextRun}</span>
                    <span>Last: {item.lastRun || ""}</span>
                    <span
                      className={`mt-1 rounded-full px-2 py-0.5 text-[10px] ${
                        item.todayDone
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {item.todayDone ? "Done today" : "Pending today"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Activity log */}
        <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
                Activity Log
              </h2>
              <p className="text-xs text-slate-500">
                Recent things I&apos;ve done for you.
              </p>
            </div>
            <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
              {activity.length} items
            </span>
          </div>
          <ol className="space-y-2 border-l border-slate-800 pl-4">
            {activity.map((item) => (
              <li key={item.id} className="relative space-y-0.5">
                <span className="absolute -left-[9px] mt-1 h-2 w-2 rounded-full bg-slate-400"></span>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{item.time}</span>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                    {item.type}
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-100">
                  {item.title}
                </div>
                <p className="text-xs text-slate-400">{item.details}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

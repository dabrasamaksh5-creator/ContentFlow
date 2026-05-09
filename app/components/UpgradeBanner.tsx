import Link from "next/link";

export default function UpgradeBanner() {
  return (
    <div className="mt-4 bg-slate-900/80 border border-emerald-500/40 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-emerald-400 mb-1">
          WANT MORE?
        </p>
        <p className="text-sm text-slate-200">
          Unlock a 7-day or 30-day content plan with ready-to-post ideas, hooks and CTAs.
        </p>
      </div>
      <Link
        href="/upgrade"
        className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 text-sm font-medium hover:bg-emerald-400"
      >
        View paid plans
      </Link>
    </div>
  );
}
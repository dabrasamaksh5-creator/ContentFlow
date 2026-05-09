type DayPlan = {
  day: number;
  content_type: string;
  idea: string;
  hook: string;
  cta: string;
};

type Props = {
  plan: DayPlan[];
};

export default function ContentPlanResults({ plan }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
      <h2 className="text-lg font-semibold mb-2">Your 3-day plan</h2>
      <p className="text-xs text-slate-400 mb-3">
        Each day uses a different format and angle based on your inputs.
      </p>
      <div className="space-y-3">
        {plan.map((day) => (
          <div
            key={day.day}
            className="border border-slate-800 rounded-lg px-3 py-2 text-sm"
          >
            <p className="text-xs text-slate-400 mb-1">
              Day {day.day} · {day.content_type}
            </p>
            <p className="font-medium mb-1">{day.idea}</p>
            <p className="text-emerald-300 mb-1">Hook: {day.hook}</p>
            <p className="text-slate-300 text-xs">CTA: {day.cta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
import { CLINIC } from "@/lib/site";

export default function TopBar({ left = "📍 Sonigara Landmark Complex, Wakad, Pune" }: { left?: string }) {
  return (
    <div className="topbar">
      <div className="wrap">
        <span className="hide-sm">{left}</span>
        <span>
          📞 <a href={`tel:${CLINIC.phoneTel}`}>{CLINIC.phoneDisplay}</a>
        </span>
        {/* Filled in with today's hours by <SiteEffects /> */}
        <span className="hide-sm" id="todayHours">🕘 Mon–Sat 9 am–9:30 pm · Sun 10 am–1 pm, 6:30–9:30 pm</span>
      </div>
    </div>
  );
}

import { sessions } from "@/content/site";

// The session types roll past like film through a gate.
export default function Ticker() {
  const row = sessions.map((s) => (
    <span key={s.slug}>{s.name}<i aria-hidden="true" /></span>
  ));
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">{row}{row}</div>
    </div>
  );
}

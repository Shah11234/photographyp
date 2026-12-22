// A round stamp that turns slowly, with the three formats Brynn shoots on.
export default function Badge() {
  return (
    <svg className="badge" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
      <circle cx="100" cy="100" r="98" fill="var(--butter)" />
      <g className="badge-text">
        <text><textPath href="#ring" textLength="462">35mm film ✦ super 8 ✦ digital ✦</textPath></text>
      </g>
      <circle cx="100" cy="100" r="22" fill="var(--brown)" />
    </svg>
  );
}

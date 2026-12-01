import type { BuildingDesignPayload, BuildingLayerKey } from "@/lib/consultant/buildings";

export function PlanCanvas({ layers }: { layers: BuildingDesignPayload["layers"] }) {
  const on = (key: BuildingLayerKey) => layers[key];

  return (
    <figure className="cw-plan">
      <svg viewBox="0 0 640 360" role="img" aria-label="Layered building schematic">
        <rect width="640" height="360" fill="#f4f8f5" />
        {on("architecture") ? (
          <g>
            <rect x="40" y="36" width="560" height="288" fill="#fff" stroke="#0f3d2e" strokeWidth="3" />
            <rect x="60" y="60" width="240" height="150" fill="#e8f5ee" stroke="#1f8a4d" />
            <text x="72" y="84">Offices</text>
            <rect x="330" y="60" width="250" height="150" fill="#eef2f8" stroke="#345" />
            <text x="342" y="84">Chamber</text>
            <rect x="60" y="230" width="170" height="74" fill="#f7eee0" stroke="#a36" />
            <text x="72" y="254">Plant</text>
            <rect x="250" y="230" width="160" height="74" fill="#eee" stroke="#555" />
            <text x="262" y="254">LV</text>
            <rect x="430" y="230" width="150" height="74" fill="#e8eefc" stroke="#246" />
            <text x="442" y="254">Entry</text>
          </g>
        ) : null}
        {on("hvac") ? (
          <g stroke="#1f8a4d" fill="none" strokeWidth="4">
            <path d="M90 300 H520" />
            <path d="M180 300 V70" />
            <path d="M400 300 V70" />
            <circle cx="90" cy="300" r="8" fill="#1f8a4d" />
          </g>
        ) : null}
        {on("electrical") ? (
          <g fill="#c9a227">
            <rect x="270" y="246" width="24" height="18" />
            <circle cx="120" cy="110" r="5" />
            <circle cx="200" cy="110" r="5" />
            <circle cx="400" cy="110" r="5" />
            <circle cx="500" cy="110" r="5" />
          </g>
        ) : null}
        {on("plumbing") ? (
          <g stroke="#3a7ca5" fill="none" strokeWidth="3" strokeDasharray="6 4">
            <path d="M80 280 H200 V90" />
          </g>
        ) : null}
        {on("fire") ? (
          <g fill="#b42318">
            <circle cx="150" cy="140" r="6" />
            <circle cx="450" cy="140" r="6" />
            <circle cx="500" cy="200" r="6" />
          </g>
        ) : null}
        {on("bms") ? (
          <g fill="#0f3d2e">
            <rect x="300" y="250" width="28" height="20" rx="3" />
            <rect x="140" y="90" width="16" height="10" />
            <rect x="460" y="90" width="16" height="10" />
          </g>
        ) : null}
      </svg>
      <figcaption>Layered schematic for the job. This is not Revit or a live drawing.</figcaption>
    </figure>
  );
}

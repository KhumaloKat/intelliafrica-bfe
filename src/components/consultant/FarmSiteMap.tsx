import { FARM_ASSETS, type FarmBriefPayload } from "@/lib/consultant/farms";

export function FarmSiteMap({ assets }: { assets: FarmBriefPayload["assets"] }) {
  return (
    <figure className="cw-plan">
      <svg viewBox="0 0 640 360" role="img" aria-label="Farm site schematic">
        <rect width="640" height="360" fill="#e7f0d8" />
        <rect x="24" y="40" width="260" height="180" fill="#c8dd9a" stroke="#3d5a1f" />
        <text x="36" y="62">North pivot</text>
        <rect x="300" y="40" width="310" height="220" fill="#d7e6b0" stroke="#3d5a1f" />
        <text x="312" y="62">Pasture</text>
        {assets.borehole ? <ellipse cx="140" cy="280" rx="70" ry="36" fill="#8ec8d8" stroke="#246" /> : null}
        {assets.borehole ? <text x="116" y="284">Dam</text> : null}
        {assets.homestead ? <rect x="430" y="270" width="150" height="60" fill="#efe6d2" stroke="#864" /> : null}
        {assets.homestead ? <text x="442" y="304">Packhouse</text> : null}
        {assets.livestock ? <rect x="250" y="250" width="90" height="70" fill="#e4d0b0" stroke="#864" /> : null}
        {assets.livestock ? <text x="262" y="288">Kraal</text> : null}
        {assets.irrigation ? <circle cx="150" cy="120" r="36" fill="none" stroke="#1f8a4d" strokeWidth="3" /> : null}
        {assets.store ? <rect x="520" y="80" width="70" height="40" fill="#ddd" stroke="#555" /> : null}
        {assets.power ? <rect x="40" y="300" width="50" height="30" fill="#f5d76e" stroke="#864" /> : null}
      </svg>
      <figcaption>
        Schematic site map. Ticked assets show on the drawing. This is not live GIS.
        {" "}
        {FARM_ASSETS.filter((item) => assets[item.key]).map((item) => item.label).join(" · ") || "No assets ticked."}
      </figcaption>
    </figure>
  );
}

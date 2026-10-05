import type { AzureKind } from "@/lib/azure-paths";

export type ShieldKind = AzureKind | "specialty";

const levelLabel: Record<ShieldKind, string> = {
  fundamentals: "FUNDAMENTALS",
  associate: "ASSOCIATE",
  expert: "EXPERT",
  specialty: "SPECIALTY",
};

const starCount: Record<ShieldKind, number> = {
  fundamentals: 1,
  associate: 2,
  expert: 1,
  specialty: 1,
};

export function AzureShield({ code, kind }: { code?: string; kind: ShieldKind }) {
  const level = levelLabel[kind];
  const stars = "★".repeat(starCount[kind]);

  return (
    <div className={`az-badge-frame az-badge-${kind}`}>
      <div className="certification-badge">
        <div className="badge-shield">
          <div className="shield-content">
            <div className="microsoft-text">Microsoft</div>
            <div className="certified-text">CERTIFIED</div>
            <div className={starCount[kind] > 1 ? "star is-double" : "star"}>{stars}</div>
          </div>
        </div>
        <div className="badge-ribbon">
          {code ? <div className="ribbon-title">{code}</div> : null}
          <div className="ribbon-subtitle">{level}</div>
        </div>
      </div>
    </div>
  );
}

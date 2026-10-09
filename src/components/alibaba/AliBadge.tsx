import type { AliKind } from "@/lib/alibaba-paths";

const levelWord: Record<AliKind, string> = {
  practitioner: "PRACTITIONER",
  associate: "ASSOCIATE",
  professional: "PROFESSIONAL",
  expert: "EXPERT",
};

export function AliBadge({ kind, band }: { kind: AliKind; band: string }) {
  return (
    <div className={`ali-badge ali-badge-${kind}`}>
      <svg className="ali-plate" viewBox="0 0 120 150" aria-hidden="true">
        <path d="M16 3h88c7 0 13 6 13 13v74L60 147 3 90V16C3 9 9 3 16 3z" />
      </svg>
      <div className="ali-face">
        <div className="ali-cap">
          <strong>Alibaba Cloud</strong>
          <em>CERTIFIED</em>
        </div>
        <div className="ali-point">
          {kind === "expert" ? <span className="ali-stars">★★★</span> : null}
          <b>{levelWord[kind]}</b>
          <small>{band}</small>
        </div>
      </div>
    </div>
  );
}

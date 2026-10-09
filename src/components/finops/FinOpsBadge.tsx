import type { FinopsKind } from "@/lib/finops-paths";
import { finopsCredentialBySlug } from "@/lib/finops-paths";

const fallback: Record<FinopsKind, { status: string; band: string }> = {
  practitioner: { status: "CERTIFIED", band: "Practitioner" },
  professional: { status: "CERTIFIED", band: "Professional" },
  engineer: { status: "CERTIFIED", band: "Engineer" },
  containers: { status: "TRAINED", band: "Containers" },
  focus: { status: "CERTIFIED", band: "FOCUS Analyst" },
  ai: { status: "CERTIFIED", band: "AI Value" },
  technology: { status: "CERTIFIED", band: "Technology Value" },
};

export function FinOpsBadge({ kind, slug }: { kind: FinopsKind; slug?: string }) {
  const credential = slug ? finopsCredentialBySlug(slug) : undefined;
  const spec = fallback[kind];
  const status = (credential?.status ?? spec.status).toUpperCase();
  const band = credential?.band ?? spec.band;

  return (
    <div className={`fo-badge fo-badge-${kind}`}>
      <div className="fo-halo">
        <div className="fo-hex">
          <span className="fo-cube" aria-hidden="true" />
          <strong>FinOps</strong>
          <em>{status}</em>
          <span className="fo-band">{band}</span>
        </div>
      </div>
    </div>
  );
}

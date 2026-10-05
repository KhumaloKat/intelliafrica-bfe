import type { EmblemKind } from "@/lib/google-paths";

const kindLabel: Record<EmblemKind, string> = {
  certificate: "Certificate",
  foundational: "Foundational",
  associate: "Associate",
  professional: "Professional",
};

export function CredentialEmblem({
  kind,
  title,
  note,
}: {
  kind: EmblemKind;
  title: string;
  note?: string;
}) {
  return (
    <div className={`gc-emblem gc-emblem-${kind}`}>
      {kind === "certificate" || kind === "foundational" ? <span className="gc-star" aria-hidden="true">★</span> : null}
      <strong>{title}</strong>
      <small>{note ?? kindLabel[kind]}</small>
    </div>
  );
}

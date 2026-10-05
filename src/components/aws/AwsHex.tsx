import type { AwsKind } from "@/lib/aws-paths";

const levelLabel: Record<AwsKind, string> = {
  foundational: "Foundational",
  associate: "Associate",
  professional: "Professional",
  specialty: "Specialty",
};

export function AwsHex({ title, kind }: { title: string; kind: AwsKind }) {
  return (
    <div className={`aws-hex aws-hex-${kind}`}>
      <span className="aws-mark">aws <i className="aws-smile" aria-hidden="true" /> certified</span>
      <strong>{title}</strong>
      <small>{levelLabel[kind]}</small>
    </div>
  );
}

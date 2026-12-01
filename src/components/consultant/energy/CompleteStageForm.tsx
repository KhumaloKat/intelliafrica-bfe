import { completeProjectStageAction } from "@/lib/consultant/complete-stage-action";
import type { ConsultantDomain } from "@/lib/consultant/domains";

export function CompleteStageForm({
  projectId,
  stageSlug,
  domain,
}: {
  projectId: string;
  stageSlug: string;
  domain: ConsultantDomain;
}) {
  return (
    <form className="cw-complete" action={completeProjectStageAction}>
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="stageSlug" value={stageSlug} />
      <input type="hidden" name="domain" value={domain} />
      <button className="cw-btn cw-btn-line" type="submit">
        Mark stage complete
      </button>
    </form>
  );
}

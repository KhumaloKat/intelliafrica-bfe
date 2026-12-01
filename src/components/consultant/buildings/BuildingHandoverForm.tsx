"use client";

import { useState } from "react";
import { saveBuildingHandoverAction } from "@/lib/consultant/buildings-actions";
import type { BuildingHandoverPayload } from "@/lib/consultant/buildings";

export function BuildingHandoverForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: BuildingHandoverPayload;
}) {
  const [commissioning, setCommissioning] = useState(initial.commissioning);
  const [findings, setFindings] = useState(initial.findings);
  const [notes, setNotes] = useState(initial.notes);

  function payload() {
    return JSON.stringify({ commissioning, findings, notes });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveBuildingHandoverAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Commissioning</h2>
      <ul className="cw-checks">
        {commissioning.map((item, index) => (
          <li key={`c-${index}`}>
            <label className="cw-check-row">
              <input
                type="checkbox"
                checked={item.done}
                onChange={(event) => {
                  const next = [...commissioning];
                  next[index] = { ...item, done: event.target.checked };
                  setCommissioning(next);
                }}
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>
      <label>
        Performance findings
        <textarea rows={4} value={findings} onChange={(event) => setFindings(event.target.value)} />
      </label>
      <label>
        Handover notes
        <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
      </label>
      <div className="cw-actions">
        <button className="cw-btn" type="submit">
          Save handover
        </button>
        <a className="cw-btn cw-btn-line" href={`/consultant/buildings/projects/${projectId}/report`}>
          Open handover pack
        </a>
      </div>
    </form>
  );
}

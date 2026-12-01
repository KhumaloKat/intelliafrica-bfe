"use client";

import { useState } from "react";
import { saveFarmRoadmapAction } from "@/lib/consultant/farms-actions";
import type { FarmRoadmapPayload } from "@/lib/consultant/farms";

export function FarmRoadmapForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: FarmRoadmapPayload;
}) {
  const [reportNotes, setReportNotes] = useState(initial.reportNotes);
  const [phases, setPhases] = useState(initial.phases);
  const [assumptions, setAssumptions] = useState(initial.assumptions);

  function payload() {
    return JSON.stringify({ reportNotes, phases, assumptions });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveFarmRoadmapAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Advisory report</h2>
      <label>
        Report
        <textarea rows={5} value={reportNotes} onChange={(event) => setReportNotes(event.target.value)} />
      </label>
      <h2>Phases</h2>
      {phases.map((phase, index) => (
        <div className="cw-card" key={`ph-${index}`}>
          <label>
            Phase
            <input
              value={phase.title}
              onChange={(event) => {
                const next = [...phases];
                next[index] = { ...phase, title: event.target.value };
                setPhases(next);
              }}
            />
          </label>
          <label>
            Timing
            <input
              value={phase.months}
              onChange={(event) => {
                const next = [...phases];
                next[index] = { ...phase, months: event.target.value };
                setPhases(next);
              }}
            />
          </label>
          <label>
            Notes
            <input
              value={phase.notes}
              onChange={(event) => {
                const next = [...phases];
                next[index] = { ...phase, notes: event.target.value };
                setPhases(next);
              }}
            />
          </label>
        </div>
      ))}
      <button
        className="cw-btn cw-btn-line"
        type="button"
        onClick={() => setPhases([...phases, { title: "", months: "", notes: "" }])}
      >
        Add phase
      </button>
      <h2>Assumptions</h2>
      {assumptions.map((item, index) => (
        <label key={`a-${index}`}>
          Assumption {index + 1}
          <input
            value={item}
            onChange={(event) => {
              const next = [...assumptions];
              next[index] = event.target.value;
              setAssumptions(next);
            }}
          />
        </label>
      ))}
      <button className="cw-btn cw-btn-line" type="button" onClick={() => setAssumptions([...assumptions, ""])}>
        Add assumption
      </button>
      <div className="cw-actions">
        <button className="cw-btn" type="submit">
          Save roadmap
        </button>
        <a className="cw-btn cw-btn-line" href={`/consultant/farms/projects/${projectId}/report`}>
          Open advisory report
        </a>
      </div>
    </form>
  );
}

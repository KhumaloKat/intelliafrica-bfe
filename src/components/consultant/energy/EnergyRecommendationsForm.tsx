"use client";

import { useState } from "react";
import { saveEnergyRecommendationsAction } from "@/lib/consultant/energy-actions";
import {
  money,
  roiScenarios,
  yearsLabel,
  type EnergyAction,
  type EnergyAuditPayload,
  type EnergyBaselinePayload,
  type EnergyDesignPayload,
  type EnergyRecommendationsPayload,
} from "@/lib/consultant/energy";

export function EnergyRecommendationsForm({
  projectId,
  initial,
  audit,
  baseline,
  design,
}: {
  projectId: string;
  initial: EnergyRecommendationsPayload;
  audit: EnergyAuditPayload;
  baseline: EnergyBaselinePayload;
  design: EnergyDesignPayload;
}) {
  const [actions, setActions] = useState(initial.actions);
  const [assumptions, setAssumptions] = useState(initial.assumptions);
  const [commissioning, setCommissioning] = useState(initial.commissioning);
  const [reportNotes, setReportNotes] = useState(initial.reportNotes);
  const scenarios = roiScenarios(audit, baseline, design);
  const maxSaving = Math.max(...scenarios.map((item) => item.annualSavingZar), 1);

  function payload() {
    return JSON.stringify({ actions, assumptions, commissioning, reportNotes });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveEnergyRecommendationsAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />

      <h2>ROI scenarios</h2>
      <p className="cw-muted">
        Baseline vs solar vs solar plus storage, using this project’s tariff, annual kWh, and design sizes.
      </p>
      <div className="cw-roi">
        {scenarios.map((item) => (
          <article key={item.id} className="cw-card">
            <strong>{item.label}</strong>
            <span>Capex {money(item.capexZar)}</span>
            <span>Saving {money(item.annualSavingZar)} / yr</span>
            <span>Payback {yearsLabel(item.paybackYears)}</span>
            <i className="cw-roi-bar" style={{ width: `${(item.annualSavingZar / maxSaving) * 100}%` }} />
          </article>
        ))}
      </div>

      <h2>Prioritised actions</h2>
      {actions.map((action, index) => (
        <div className="cw-card" key={`action-${index}`}>
          <label>
            Action
            <input
              value={action.title}
              onChange={(event) => {
                const next = [...actions];
                next[index] = { ...action, title: event.target.value };
                setActions(next);
              }}
            />
          </label>
          <label>
            Priority
            <select
              value={action.priority}
              onChange={(event) => {
                const next = [...actions];
                next[index] = {
                  ...action,
                  priority: event.target.value as EnergyAction["priority"],
                };
                setActions(next);
              }}
            >
              <option value="1">1 — first</option>
              <option value="2">2 — next</option>
              <option value="3">3 — later</option>
            </select>
          </label>
          <label>
            Notes
            <input
              value={action.notes}
              onChange={(event) => {
                const next = [...actions];
                next[index] = { ...action, notes: event.target.value };
                setActions(next);
              }}
            />
          </label>
        </div>
      ))}
      <button
        className="cw-btn cw-btn-line"
        type="button"
        onClick={() => setActions([...actions, { title: "", priority: "2", notes: "" }])}
      >
        Add action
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
      <button
        className="cw-btn cw-btn-line"
        type="button"
        onClick={() => setAssumptions([...assumptions, ""])}
      >
        Add assumption
      </button>

      <h2>Commissioning checklist</h2>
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
        Client report notes
        <textarea rows={5} value={reportNotes} onChange={(event) => setReportNotes(event.target.value)} />
      </label>
      <div className="cw-actions">
        <button className="cw-btn" type="submit">
          Save recommendations
        </button>
        <a className="cw-btn cw-btn-line" href={`/consultant/energy/projects/${projectId}/report`}>
          Open client report
        </a>
      </div>
    </form>
  );
}

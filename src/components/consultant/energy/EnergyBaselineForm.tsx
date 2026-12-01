"use client";

import { useMemo, useState } from "react";
import { EnergyBars, EndUseBars } from "@/components/consultant/energy/EnergyBars";
import { saveEnergyBaselineAction } from "@/lib/consultant/energy-actions";
import {
  MONTHS,
  annualKwh,
  loadFactor,
  type EnergyBaselinePayload,
} from "@/lib/consultant/energy";

export function EnergyBaselineForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: EnergyBaselinePayload;
}) {
  const [monthlyKwh, setMonthlyKwh] = useState(initial.monthlyKwh);
  const [endUse, setEndUse] = useState(initial.endUse);
  const [peakDemandKw, setPeakDemandKw] = useState(initial.peakDemandKw);
  const [averageDemandKw, setAverageDemandKw] = useState(initial.averageDemandKw);
  const [notes, setNotes] = useState(initial.notes);

  const total = useMemo(() => annualKwh(monthlyKwh), [monthlyKwh]);
  const factor = loadFactor(peakDemandKw, averageDemandKw);

  function payload() {
    return JSON.stringify({
      monthlyKwh,
      endUse,
      peakDemandKw,
      averageDemandKw,
      notes,
      ranAt: initial.ranAt,
    });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveEnergyBaselineAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Load profiles</h2>
      <p className="cw-muted">Monthly kWh from bills. Saving runs the analysis.</p>
      <div className="cw-months">
        {MONTHS.map((month, index) => (
          <label key={month}>
            {month}
            <input
              type="number"
              min="0"
              value={monthlyKwh[index] || 0}
              onChange={(event) => {
                const next = [...monthlyKwh];
                next[index] = Number(event.target.value) || 0;
                setMonthlyKwh(next);
              }}
            />
          </label>
        ))}
      </div>
      <EnergyBars values={monthlyKwh} labels={[...MONTHS]} caption={`Annual ${total.toLocaleString("en-ZA")} kWh`} />

      <h2>End-use review</h2>
      <div className="cw-grid-2">
        {(
          [
            ["hvac", "HVAC"],
            ["lighting", "Lighting"],
            ["motors", "Motors / pumps"],
            ["it", "IT"],
            ["other", "Other"],
          ] as const
        ).map(([key, label]) => (
          <label key={key}>
            {label} (%)
            <input
              type="number"
              min="0"
              max="100"
              value={endUse[key]}
              onChange={(event) =>
                setEndUse({
                  ...endUse,
                  [key]: event.target.value === "" ? "" : Number(event.target.value),
                })
              }
            />
          </label>
        ))}
      </div>
      <EndUseBars
        items={[
          { label: "HVAC", value: Number(endUse.hvac) || 0 },
          { label: "Lighting", value: Number(endUse.lighting) || 0 },
          { label: "Motors", value: Number(endUse.motors) || 0 },
          { label: "IT", value: Number(endUse.it) || 0 },
          { label: "Other", value: Number(endUse.other) || 0 },
        ]}
      />

      <h2>Demand and efficiency</h2>
      <div className="cw-grid-2">
        <label>
          Peak demand (kW)
          <input
            type="number"
            min="0"
            value={peakDemandKw}
            onChange={(event) =>
              setPeakDemandKw(event.target.value === "" ? "" : Number(event.target.value))
            }
          />
        </label>
        <label>
          Average demand (kW)
          <input
            type="number"
            min="0"
            value={averageDemandKw}
            onChange={(event) =>
              setAverageDemandKw(event.target.value === "" ? "" : Number(event.target.value))
            }
          />
        </label>
      </div>
      <p className="cw-note">
        Load factor {factor === null ? "needs peak and average demand" : `${Math.round(factor * 100)}%`}.
        {initial.ranAt ? ` Last run ${new Date(initial.ranAt).toLocaleString("en-ZA")}.` : " Save to run analysis."}
      </p>
      <label>
        Notes
        <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
      </label>
      <button className="cw-btn" type="submit">
        Run analysis and save
      </button>
    </form>
  );
}

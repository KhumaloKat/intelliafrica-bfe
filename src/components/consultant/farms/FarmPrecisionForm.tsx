"use client";

import { useState } from "react";
import { saveFarmPrecisionAction } from "@/lib/consultant/farms-actions";
import { PRECISION_OPTIONS, type PrecisionKey, type FarmPrecisionPayload } from "@/lib/consultant/farms";

export function FarmPrecisionForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: FarmPrecisionPayload;
}) {
  const [components, setComponents] = useState(initial.components);
  const [notes, setNotes] = useState(initial.notes);

  function payload() {
    return JSON.stringify({ components, notes });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveFarmPrecisionAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Precision systems</h2>
      <p className="cw-muted">Tick GPS, sensors, drones, PLC, connectivity, and automation. No live farm telemetry.</p>
      <div className="cw-chips">
        {PRECISION_OPTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={components[item.key] ? "is-on" : undefined}
            onClick={() =>
              setComponents((current) => ({
                ...current,
                [item.key]: !current[item.key as PrecisionKey],
              }))
            }
          >
            {item.label}
          </button>
        ))}
      </div>
      <label>
        Design notes
        <textarea rows={5} value={notes} onChange={(event) => setNotes(event.target.value)} />
      </label>
      <button className="cw-btn" type="submit">
        Save design
      </button>
    </form>
  );
}

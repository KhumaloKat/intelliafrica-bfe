"use client";

import { useState } from "react";
import { saveEnergyDesignAction } from "@/lib/consultant/energy-actions";
import {
  ENERGY_COMPONENTS,
  type EnergyComponentKey,
  type EnergyDesignPayload,
} from "@/lib/consultant/energy";

export function EnergyDesignForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: EnergyDesignPayload;
}) {
  const [components, setComponents] = useState(initial.components);
  const [solarKwp, setSolarKwp] = useState(initial.solarKwp);
  const [storageKwh, setStorageKwh] = useState(initial.storageKwh);
  const [notes, setNotes] = useState(initial.notes);

  function toggle(key: EnergyComponentKey) {
    setComponents((current) => ({ ...current, [key]: !current[key] }));
  }

  function payload() {
    return JSON.stringify({ components, solarKwp, storageKwh, notes });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveEnergyDesignAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Plant options</h2>
      <p className="cw-muted">
        Select generation, storage, and controls. Nothing here talks to live PLC or meters.
      </p>
      <div className="cw-chips">
        {ENERGY_COMPONENTS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={components[item.key] ? "is-on" : undefined}
            onClick={() => toggle(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="cw-grid-2">
        <label>
          Solar size (kWp)
          <input
            type="number"
            min="0"
            value={solarKwp}
            onChange={(event) =>
              setSolarKwp(event.target.value === "" ? "" : Number(event.target.value))
            }
          />
        </label>
        <label>
          Storage (kWh)
          <input
            type="number"
            min="0"
            value={storageKwh}
            onChange={(event) =>
              setStorageKwh(event.target.value === "" ? "" : Number(event.target.value))
            }
          />
        </label>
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

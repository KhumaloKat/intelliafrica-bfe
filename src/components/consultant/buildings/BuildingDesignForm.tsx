"use client";

import { useState } from "react";
import { PlanCanvas } from "@/components/consultant/PlanCanvas";
import { saveBuildingDesignAction } from "@/lib/consultant/buildings-actions";
import { BUILDING_LAYERS, type BuildingDesignPayload } from "@/lib/consultant/buildings";

export function BuildingDesignForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: BuildingDesignPayload;
}) {
  const [hvac, setHvac] = useState(initial.hvac);
  const [electrical, setElectrical] = useState(initial.electrical);
  const [plumbing, setPlumbing] = useState(initial.plumbing);
  const [fire, setFire] = useState(initial.fire);
  const [bms, setBms] = useState(initial.bms);
  const [layers, setLayers] = useState(initial.layers);

  function payload() {
    return JSON.stringify({ hvac, electrical, plumbing, fire, bms, layers });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveBuildingDesignAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>MEP and BMS notes</h2>
      <label>
        HVAC
        <textarea rows={3} value={hvac} onChange={(event) => setHvac(event.target.value)} />
      </label>
      <label>
        Electrical
        <textarea rows={3} value={electrical} onChange={(event) => setElectrical(event.target.value)} />
      </label>
      <label>
        Plumbing
        <textarea rows={3} value={plumbing} onChange={(event) => setPlumbing(event.target.value)} />
      </label>
      <label>
        Fire
        <textarea rows={3} value={fire} onChange={(event) => setFire(event.target.value)} />
      </label>
      <label>
        BMS
        <textarea rows={3} value={bms} onChange={(event) => setBms(event.target.value)} />
      </label>
      <h2>Plan canvas</h2>
      <div className="cw-chips">
        {BUILDING_LAYERS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={layers[item.key] ? "is-on" : undefined}
            onClick={() =>
              setLayers((current) => ({ ...current, [item.key]: !current[item.key] }) as typeof layers)
            }
          >
            {item.label}
          </button>
        ))}
      </div>
      <PlanCanvas layers={layers} />
      <button className="cw-btn" type="submit">
        Save design
      </button>
    </form>
  );
}

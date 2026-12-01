"use client";

import { useState } from "react";
import {
  loadMidrandSampleAction,
  saveEnergyAuditAction,
  uploadEnergyBillAction,
  deleteEnergyBillAction,
} from "@/lib/consultant/energy-actions";
import type { EnergyAuditPayload, EnergyMeter } from "@/lib/consultant/energy";

type BillFile = {
  id: string;
  originalName: string;
  sizeBytes: number | null;
};

const emptyMeter = (): EnergyMeter => ({
  name: "",
  type: "Submeter",
  location: "",
  notes: "",
});

export function EnergyAuditForm({
  projectId,
  initial,
  bills,
}: {
  projectId: string;
  initial: EnergyAuditPayload;
  bills: BillFile[];
}) {
  const [facility, setFacility] = useState(initial.facility);
  const [siteAssessment, setSiteAssessment] = useState(initial.siteAssessment);
  const [meters, setMeters] = useState(initial.meters);

  function payload() {
    return JSON.stringify({ facility, siteAssessment, meters });
  }

  return (
    <div className="cw-stack">
      <form action={loadMidrandSampleAction}>
        <input type="hidden" name="projectId" value={projectId} />
        <button className="cw-btn cw-btn-line" type="submit">
          Load Midrand sample
        </button>
      </form>

      <form
        className="cw-form is-wide"
        action={saveEnergyAuditAction}
        onSubmit={(event) => {
          const input = event.currentTarget.elements.namedItem("payload");
          if (input instanceof HTMLInputElement) input.value = payload();
        }}
      >
        <input type="hidden" name="projectId" value={projectId} />
        <input type="hidden" name="payload" value="" />
        <h2>Facility profile</h2>
        <div className="cw-grid-2">
          <label>
            Facility name
            <input
              value={facility.name}
              onChange={(event) => setFacility({ ...facility, name: event.target.value })}
              required
            />
          </label>
          <label>
            Site type
            <select
              value={facility.type}
              onChange={(event) =>
                setFacility({
                  ...facility,
                  type: event.target.value as EnergyAuditPayload["facility"]["type"],
                })
              }
            >
              <option value="building">Building</option>
              <option value="farm">Farm</option>
              <option value="combined">Combined site</option>
            </select>
          </label>
          <label>
            Floor area (m²)
            <input
              type="number"
              min="0"
              value={facility.floorAreaM2}
              onChange={(event) =>
                setFacility({
                  ...facility,
                  floorAreaM2: event.target.value === "" ? "" : Number(event.target.value),
                })
              }
            />
          </label>
          <label>
            Occupancy hours / day
            <input
              type="number"
              min="0"
              max="24"
              value={facility.occupancyHours}
              onChange={(event) =>
                setFacility({
                  ...facility,
                  occupancyHours: event.target.value === "" ? "" : Number(event.target.value),
                })
              }
            />
          </label>
          <label>
            Tariff (R/kWh)
            <input
              type="number"
              min="0"
              step="0.01"
              value={facility.tariffZarPerKwh}
              onChange={(event) =>
                setFacility({
                  ...facility,
                  tariffZarPerKwh: event.target.value === "" ? "" : Number(event.target.value),
                })
              }
            />
          </label>
          <label>
            Bill year
            <input
              type="number"
              min="2000"
              value={facility.year}
              onChange={(event) =>
                setFacility({
                  ...facility,
                  year: event.target.value === "" ? "" : Number(event.target.value),
                })
              }
            />
          </label>
        </div>
        <label>
          Site assessment
          <textarea
            rows={5}
            value={siteAssessment}
            onChange={(event) => setSiteAssessment(event.target.value)}
          />
        </label>
        <h2>Meter inventory</h2>
        {meters.map((meter, index) => (
          <div className="cw-grid-2 cw-card" key={`meter-${index}`}>
            <label>
              Meter
              <input
                value={meter.name}
                onChange={(event) => {
                  const next = [...meters];
                  next[index] = { ...meter, name: event.target.value };
                  setMeters(next);
                }}
              />
            </label>
            <label>
              Type
              <input
                value={meter.type}
                onChange={(event) => {
                  const next = [...meters];
                  next[index] = { ...meter, type: event.target.value };
                  setMeters(next);
                }}
              />
            </label>
            <label>
              Location
              <input
                value={meter.location}
                onChange={(event) => {
                  const next = [...meters];
                  next[index] = { ...meter, location: event.target.value };
                  setMeters(next);
                }}
              />
            </label>
            <label>
              Notes
              <input
                value={meter.notes}
                onChange={(event) => {
                  const next = [...meters];
                  next[index] = { ...meter, notes: event.target.value };
                  setMeters(next);
                }}
              />
            </label>
          </div>
        ))}
        <div className="cw-actions">
          <button
            className="cw-btn cw-btn-line"
            type="button"
            onClick={() => setMeters([...meters, emptyMeter()])}
          >
            Add meter
          </button>
          <button className="cw-btn" type="submit">
            Save audit
          </button>
        </div>
      </form>

      <section>
        <h2>Utility bills</h2>
        <p className="cw-muted">PDF, Excel, or CSV. Same pattern as a profile upload: pick a file, it saves on the server.</p>
        <ul className="cw-files">
          {bills.length === 0 ? <li>No bills yet.</li> : null}
          {bills.map((file) => (
            <li key={file.id}>
              <a href={`/consultant/files/${file.id}`}>{file.originalName}</a>
              <form action={deleteEnergyBillAction}>
                <input type="hidden" name="projectId" value={projectId} />
                <input type="hidden" name="fileId" value={file.id} />
                <button type="submit">Remove</button>
              </form>
            </li>
          ))}
        </ul>
        <form className="cw-form is-wide" action={uploadEnergyBillAction}>
          <input type="hidden" name="projectId" value={projectId} />
          <label>
            Upload bill
            <input name="file" type="file" accept=".pdf,.csv,.xls,.xlsx,application/pdf,text/csv" required />
          </label>
          <button className="cw-btn" type="submit">
            Save bill
          </button>
        </form>
      </section>
    </div>
  );
}

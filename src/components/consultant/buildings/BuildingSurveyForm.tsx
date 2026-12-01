"use client";

import { useState } from "react";
import {
  deleteBuildingDrawingAction,
  loadMidrandBuildingSampleAction,
  saveBuildingSurveyAction,
  uploadBuildingDrawingAction,
} from "@/lib/consultant/buildings-actions";
import type { BuildingAsset, BuildingSurveyPayload } from "@/lib/consultant/buildings";

type FileRow = { id: string; originalName: string };

export function BuildingSurveyForm({
  projectId,
  initial,
  drawings,
}: {
  projectId: string;
  initial: BuildingSurveyPayload;
  drawings: FileRow[];
}) {
  const [brief, setBrief] = useState(initial.brief);
  const [occupancy, setOccupancy] = useState(initial.occupancy);
  const [site, setSite] = useState(initial.site);
  const [needs, setNeeds] = useState(initial.needs);
  const [assets, setAssets] = useState(initial.assets);

  function payload() {
    return JSON.stringify({ brief, occupancy, site, needs, assets });
  }

  return (
    <div className="cw-stack">
      <form action={loadMidrandBuildingSampleAction}>
        <input type="hidden" name="projectId" value={projectId} />
        <button className="cw-btn cw-btn-line" type="submit">
          Load Midrand sample
        </button>
      </form>
      <form
        className="cw-form is-wide"
        action={saveBuildingSurveyAction}
        onSubmit={(event) => {
          const input = event.currentTarget.elements.namedItem("payload");
          if (input instanceof HTMLInputElement) input.value = payload();
        }}
      >
        <input type="hidden" name="projectId" value={projectId} />
        <input type="hidden" name="payload" value="" />
        <h2>Client brief</h2>
        <label>
          Brief
          <textarea rows={4} value={brief} onChange={(event) => setBrief(event.target.value)} />
        </label>
        <label>
          Occupancy
          <input value={occupancy} onChange={(event) => setOccupancy(event.target.value)} />
        </label>
        <h2>Site profile</h2>
        <div className="cw-grid-2">
          <label>
            Site name
            <input value={site.name} onChange={(event) => setSite({ ...site, name: event.target.value })} />
          </label>
          <label>
            Address
            <input value={site.address} onChange={(event) => setSite({ ...site, address: event.target.value })} />
          </label>
          <label>
            Floors
            <input
              type="number"
              min="0"
              value={site.floors}
              onChange={(event) =>
                setSite({ ...site, floors: event.target.value === "" ? "" : Number(event.target.value) })
              }
            />
          </label>
          <label>
            Floor area (m²)
            <input
              type="number"
              min="0"
              value={site.floorAreaM2}
              onChange={(event) =>
                setSite({ ...site, floorAreaM2: event.target.value === "" ? "" : Number(event.target.value) })
              }
            />
          </label>
          <label>
            Year built
            <input
              type="number"
              min="1800"
              value={site.yearBuilt}
              onChange={(event) =>
                setSite({ ...site, yearBuilt: event.target.value === "" ? "" : Number(event.target.value) })
              }
            />
          </label>
        </div>
        <h2>Needs</h2>
        {needs.map((item, index) => (
          <label key={`need-${index}`}>
            Need {index + 1}
            <input
              value={item}
              onChange={(event) => {
                const next = [...needs];
                next[index] = event.target.value;
                setNeeds(next);
              }}
            />
          </label>
        ))}
        <button className="cw-btn cw-btn-line" type="button" onClick={() => setNeeds([...needs, ""])}>
          Add need
        </button>
        <h2>Asset register</h2>
        {assets.map((asset, index) => (
          <div className="cw-card" key={`asset-${index}`}>
            <div className="cw-grid-2">
              <label>
                Asset
                <input
                  value={asset.name}
                  onChange={(event) => {
                    const next = [...assets];
                    next[index] = { ...asset, name: event.target.value };
                    setAssets(next);
                  }}
                />
              </label>
              <label>
                System
                <input
                  value={asset.system}
                  onChange={(event) => {
                    const next = [...assets];
                    next[index] = { ...asset, system: event.target.value };
                    setAssets(next);
                  }}
                />
              </label>
              <label>
                Condition
                <input
                  value={asset.condition}
                  onChange={(event) => {
                    const next = [...assets];
                    next[index] = { ...asset, condition: event.target.value };
                    setAssets(next);
                  }}
                />
              </label>
              <label>
                Notes
                <input
                  value={asset.notes}
                  onChange={(event) => {
                    const next = [...assets];
                    next[index] = { ...asset, notes: event.target.value };
                    setAssets(next);
                  }}
                />
              </label>
            </div>
          </div>
        ))}
        <div className="cw-actions">
          <button
            className="cw-btn cw-btn-line"
            type="button"
            onClick={() =>
              setAssets([...assets, { name: "", system: "HVAC", condition: "Unknown", notes: "" } satisfies BuildingAsset])
            }
          >
            Add asset
          </button>
          <button className="cw-btn" type="submit">
            Save survey
          </button>
        </div>
      </form>
      <section>
        <h2>Drawings</h2>
        <p className="cw-muted">PDF, PNG, JPG, or SVG. This is a file store, not AutoCAD.</p>
        <ul className="cw-files">
          {drawings.length === 0 ? <li>No drawings yet.</li> : null}
          {drawings.map((file) => (
            <li key={file.id}>
              <a href={`/consultant/files/${file.id}`}>{file.originalName}</a>
              <form action={deleteBuildingDrawingAction}>
                <input type="hidden" name="projectId" value={projectId} />
                <input type="hidden" name="fileId" value={file.id} />
                <button type="submit">Remove</button>
              </form>
            </li>
          ))}
        </ul>
        <form className="cw-form is-wide" action={uploadBuildingDrawingAction}>
          <input type="hidden" name="projectId" value={projectId} />
          <label>
            Upload drawing
            <input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,image/*,application/pdf" required />
          </label>
          <button className="cw-btn" type="submit">
            Save drawing
          </button>
        </form>
      </section>
    </div>
  );
}

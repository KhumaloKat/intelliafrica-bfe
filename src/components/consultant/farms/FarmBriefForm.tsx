"use client";

import { useState } from "react";
import { FarmSiteMap } from "@/components/consultant/FarmSiteMap";
import {
  deleteFarmMapAction,
  loadMidrandFarmSampleAction,
  saveFarmBriefAction,
  uploadFarmMapAction,
} from "@/lib/consultant/farms-actions";
import { FARM_ASSETS, type FarmAssetKey, type FarmBriefPayload } from "@/lib/consultant/farms";

type FileRow = { id: string; originalName: string };

export function FarmBriefForm({
  projectId,
  initial,
  maps,
}: {
  projectId: string;
  initial: FarmBriefPayload;
  maps: FileRow[];
}) {
  const [name, setName] = useState(initial.name);
  const [hectares, setHectares] = useState(initial.hectares);
  const [enterprise, setEnterprise] = useState(initial.enterprise);
  const [notes, setNotes] = useState(initial.notes);
  const [assets, setAssets] = useState(initial.assets);

  function payload() {
    return JSON.stringify({ name, hectares, enterprise, notes, assets });
  }

  return (
    <div className="cw-stack">
      <form action={loadMidrandFarmSampleAction}>
        <input type="hidden" name="projectId" value={projectId} />
        <button className="cw-btn cw-btn-line" type="submit">
          Load Midrand sample
        </button>
      </form>
      <form
        className="cw-form is-wide"
        action={saveFarmBriefAction}
        onSubmit={(event) => {
          const input = event.currentTarget.elements.namedItem("payload");
          if (input instanceof HTMLInputElement) input.value = payload();
        }}
      >
        <input type="hidden" name="projectId" value={projectId} />
        <input type="hidden" name="payload" value="" />
        <h2>Farm brief</h2>
        <div className="cw-grid-2">
          <label>
            Farm name
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            Hectares
            <input
              type="number"
              min="0"
              value={hectares}
              onChange={(event) => setHectares(event.target.value === "" ? "" : Number(event.target.value))}
            />
          </label>
        </div>
        <label>
          Enterprise
          <input value={enterprise} onChange={(event) => setEnterprise(event.target.value)} />
        </label>
        <label>
          Notes
          <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
        </label>
        <h2>Existing assets</h2>
        <div className="cw-chips">
          {FARM_ASSETS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={assets[item.key] ? "is-on" : undefined}
              onClick={() =>
                setAssets((current) => ({ ...current, [item.key]: !current[item.key as FarmAssetKey] }))
              }
            >
              {item.label}
            </button>
          ))}
        </div>
        <FarmSiteMap assets={assets} />
        <button className="cw-btn" type="submit">
          Save brief
        </button>
      </form>
      <section>
        <h2>Site map file</h2>
        <p className="cw-muted">Upload a PDF, PNG, JPG, or SVG. The schematic above is not live GIS.</p>
        <ul className="cw-files">
          {maps.length === 0 ? <li>No map yet.</li> : null}
          {maps.map((file) => (
            <li key={file.id}>
              <a href={`/consultant/files/${file.id}`}>{file.originalName}</a>
              <form action={deleteFarmMapAction}>
                <input type="hidden" name="projectId" value={projectId} />
                <input type="hidden" name="fileId" value={file.id} />
                <button type="submit">Remove</button>
              </form>
            </li>
          ))}
        </ul>
        <form className="cw-form is-wide" action={uploadFarmMapAction}>
          <input type="hidden" name="projectId" value={projectId} />
          <label>
            Upload map
            <input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,image/*,application/pdf" required />
          </label>
          <button className="cw-btn" type="submit">
            Save map
          </button>
        </form>
      </section>
    </div>
  );
}

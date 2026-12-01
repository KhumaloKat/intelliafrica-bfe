"use client";

import { useState } from "react";
import { saveBuildingControlsAction } from "@/lib/consultant/buildings-actions";
import type { BuildingControlsPayload, BuildingTest } from "@/lib/consultant/buildings";

export function BuildingControlsForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: BuildingControlsPayload;
}) {
  const [network, setNetwork] = useState(initial.network);
  const [scada, setScada] = useState(initial.scada);
  const [plcPoints, setPlcPoints] = useState(initial.plcPoints);
  const [tests, setTests] = useState(initial.tests);

  function payload() {
    return JSON.stringify({ network, scada, plcPoints, tests });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveBuildingControlsAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Network and SCADA</h2>
      <p className="cw-muted">Record the intended network and tests. Nothing here talks to a live PLC.</p>
      <label>
        Network
        <textarea rows={3} value={network} onChange={(event) => setNetwork(event.target.value)} />
      </label>
      <label>
        SCADA / interfaces
        <textarea rows={3} value={scada} onChange={(event) => setScada(event.target.value)} />
      </label>
      <h2>PLC points</h2>
      {plcPoints.map((point, index) => (
        <div className="cw-grid-2" key={`p-${index}`}>
          <label>
            Tag
            <input
              value={point.tag}
              onChange={(event) => {
                const next = [...plcPoints];
                next[index] = { ...point, tag: event.target.value };
                setPlcPoints(next);
              }}
            />
          </label>
          <label>
            Description
            <input
              value={point.description}
              onChange={(event) => {
                const next = [...plcPoints];
                next[index] = { ...point, description: event.target.value };
                setPlcPoints(next);
              }}
            />
          </label>
        </div>
      ))}
      <button
        className="cw-btn cw-btn-line"
        type="button"
        onClick={() => setPlcPoints([...plcPoints, { tag: "", description: "" }])}
      >
        Add point
      </button>
      <h2>Pass / fail tests</h2>
      {tests.map((test, index) => (
        <div className="cw-card" key={`t-${index}`}>
          <label>
            Test
            <input
              value={test.name}
              onChange={(event) => {
                const next = [...tests];
                next[index] = { ...test, name: event.target.value };
                setTests(next);
              }}
            />
          </label>
          <label>
            Result
            <select
              value={test.result}
              onChange={(event) => {
                const next = [...tests];
                next[index] = { ...test, result: event.target.value as BuildingTest["result"] };
                setTests(next);
              }}
            >
              <option value="pending">Pending</option>
              <option value="pass">Pass</option>
              <option value="fail">Fail</option>
            </select>
          </label>
          <label>
            Notes
            <input
              value={test.notes}
              onChange={(event) => {
                const next = [...tests];
                next[index] = { ...test, notes: event.target.value };
                setTests(next);
              }}
            />
          </label>
        </div>
      ))}
      <button className="cw-btn" type="submit">
        Save controls
      </button>
    </form>
  );
}

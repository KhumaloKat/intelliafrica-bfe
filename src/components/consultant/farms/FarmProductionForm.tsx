"use client";

import { useState } from "react";
import { saveFarmProductionAction } from "@/lib/consultant/farms-actions";
import type { FarmProductionPayload, ProductionCard } from "@/lib/consultant/farms";

export function FarmProductionForm({
  projectId,
  initial,
}: {
  projectId: string;
  initial: FarmProductionPayload;
}) {
  const [cards, setCards] = useState(initial.cards);
  const [gaps, setGaps] = useState(initial.gaps);

  function payload() {
    return JSON.stringify({ cards, gaps });
  }

  return (
    <form
      className="cw-form is-wide"
      action={saveFarmProductionAction}
      onSubmit={(event) => {
        const input = event.currentTarget.elements.namedItem("payload");
        if (input instanceof HTMLInputElement) input.value = payload();
      }}
    >
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="payload" value="" />
      <h2>Production cards</h2>
      {cards.map((card, index) => (
        <article className="cw-card" key={`card-${index}`}>
          <div className="cw-grid-2">
            <label>
              Enterprise
              <input
                value={card.name}
                onChange={(event) => {
                  const next = [...cards];
                  next[index] = { ...card, name: event.target.value };
                  setCards(next);
                }}
              />
            </label>
            <label>
              Area (ha)
              <input
                type="number"
                min="0"
                value={card.areaHa}
                onChange={(event) => {
                  const next = [...cards];
                  next[index] = {
                    ...card,
                    areaHa: event.target.value === "" ? "" : Number(event.target.value),
                  };
                  setCards(next);
                }}
              />
            </label>
          </div>
          <label>
            Yield / notes
            <input
              value={card.yieldNote}
              onChange={(event) => {
                const next = [...cards];
                next[index] = { ...card, yieldNote: event.target.value };
                setCards(next);
              }}
            />
          </label>
          <label>
            Losses
            <input
              value={card.losses}
              onChange={(event) => {
                const next = [...cards];
                next[index] = { ...card, losses: event.target.value };
                setCards(next);
              }}
            />
          </label>
        </article>
      ))}
      <button
        className="cw-btn cw-btn-line"
        type="button"
        onClick={() =>
          setCards([...cards, { name: "", areaHa: "", yieldNote: "", losses: "" } satisfies ProductionCard])
        }
      >
        Add card
      </button>
      <label>
        Measurement gaps
        <textarea rows={4} value={gaps} onChange={(event) => setGaps(event.target.value)} />
      </label>
      <button className="cw-btn" type="submit">
        Save production
      </button>
    </form>
  );
}

export function EnergyBars({
  values,
  labels,
  caption,
}: {
  values: number[];
  labels: string[];
  caption: string;
}) {
  const max = Math.max(...values.map((value) => Number(value) || 0), 1);

  return (
    <figure className="cw-chart">
      <div className="cw-bars" role="img" aria-label={caption}>
        {values.map((value, index) => {
          const n = Number(value) || 0;
          return (
            <div className="cw-bar-col" key={`${labels[index]}-${index}`}>
              <div className="cw-bar" style={{ height: `${(n / max) * 100}%` }} title={`${labels[index]}: ${n}`} />
              <span>{labels[index]}</span>
            </div>
          );
        })}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function EndUseBars({
  items,
}: {
  items: { label: string; value: number }[];
}) {
  const total = items.reduce((sum, item) => sum + (item.value || 0), 0) || 1;
  return (
    <ul className="cw-enduse">
      {items.map((item) => (
        <li key={item.label}>
          <span>
            {item.label} · {item.value || 0}%
          </span>
          <i style={{ width: `${((item.value || 0) / total) * 100}%` }} />
        </li>
      ))}
    </ul>
  );
}

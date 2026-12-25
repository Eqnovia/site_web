import { useText } from '../locales';

/** Journée type : production solaire, surplus stocké à midi, restitution à la pointe du soir. */
export function StorageChart() {
  const { chart } = useText().solutions.storage;
  const hourPositions = [20, 105, 155, 240, 362];
  return (
    <figure className="chart">
      <svg viewBox="0 0 400 210" role="img" aria-label={chart.label}>
        <rect className="chart-peak" x="282" y="20" width="36" height="150" />
        <text className="chart-text is-sun" x="300" y="34">{chart.peak}</text>
        <path className="chart-production" d="M30 170C110 170 120 30 160 30s50 140 130 140z" />
        <path className="chart-surplus" d="M118 110c12-40 27-80 42-80s30 40 42 80z" />
        <text className="chart-text" x="160" y="80">{chart.charge}</text>
        <path className="chart-released" d="M286 170V98c10-6 20-6 32 2v70z" />
        <text className="chart-text is-dark" x="302" y="140">{chart.discharge}</text>
        <path className="chart-consumption" d="M20 132c40-12 60-20 98-22h84c38 0 60-18 94-18 22 0 44 26 84 36" />
        <line className="chart-axis" x1="20" y1="170" x2="380" y2="170" />
        {chart.hours.map((hour, index) => (
          <text key={hour} className="chart-hour" x={hourPositions[index]} y="188">{hour}</text>
        ))}
      </svg>
      <figcaption>
        <span><i className="is-line" />{chart.consumption}</span>
        <span><i className="is-production" />{chart.production}</span>
        <span><i className="is-surplus" />{chart.surplus}</span>
        <span><i className="is-released" />{chart.released}</span>
        <em>{chart.caption}</em>
      </figcaption>
    </figure>
  );
}

import { stats } from '../data/content.js';

export default function StatStrip() {
  return (
    <div className="stat-strip">
      <div className="wrap">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';

export default function Checklist({ title, icon = '✅', items }) {
  const [checked, setChecked] = useState({});

  const toggle = (i) =>
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));

  const total = items.length;
  const done = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="checklist">
      <p className="checklist-title">
        {icon} {title}
        <span
          className="badge badge-black"
          style={{ marginLeft: 'auto', fontSize: '0.8rem' }}
        >
          {done}/{total} ({pct}%)
        </span>
      </p>

      {/* Progress bar */}
      <div
        style={{
          height: 6,
          background: '#E0E0E0',
          borderRadius: 99,
          marginBottom: 16,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: pct === 100 ? '#2ECC71' : '#FFE135',
            borderRadius: 99,
            transition: 'width 0.4s ease',
          }}
        />
      </div>

      {items.map((item, i) => (
        <label key={i} className="checklist-item" htmlFor={`check-${i}`}>
          <input
            type="checkbox"
            id={`check-${i}`}
            checked={!!checked[i]}
            onChange={() => toggle(i)}
          />
          <div
            className="checklist-checkbox"
            style={
              checked[i]
                ? { background: '#2ECC71', borderColor: '#2ECC71' }
                : {}
            }
          >
            {checked[i] && '✓'}
          </div>
          <span
            className="checklist-text"
            style={checked[i] ? { textDecoration: 'line-through', color: '#999' } : {}}
          >
            {item}
          </span>
        </label>
      ))}

      {pct === 100 && (
        <div
          style={{
            marginTop: 16,
            padding: '12px 16px',
            background: '#E8F5E9',
            borderRadius: 10,
            color: '#2E7D32',
            fontWeight: 700,
            fontFamily: 'Outfit, sans-serif',
            textAlign: 'center',
          }}
        >
          🎉 Luar biasa! Kamu sudah menguasai semua poin di level ini!
        </div>
      )}
    </div>
  );
}

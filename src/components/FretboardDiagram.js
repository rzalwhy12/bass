// Fretboard SVG diagram with highlighted notes
// props: title, notes (array of {string, fret, label, color})
// string: 1=G, 2=D, 3=A, 4=E (from top to bottom visually)

export default function FretboardDiagram({ title, notes = [], frets = 12, startFret = 0 }) {
  const stringNames = ['G', 'D', 'A', 'E'];
  const openNotes = ['G', 'D', 'A', 'E'];

  const W = 700;
  const H = 140;
  const LEFT = 60;
  const TOP = 20;
  const FRET_W = (W - LEFT - 20) / frets;
  const STRING_H = (H - TOP - 20) / 3;

  const fretNumbers = Array.from({ length: frets }, (_, i) => i + startFret + 1);
  const dotFrets = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];

  return (
    <div className="fretboard-container">
      {title && <p className="fretboard-label">{title}</p>}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="fretboard-svg"
        aria-label={`Diagram fretboard: ${title}`}
      >
        {/* Nut */}
        <rect x={LEFT} y={TOP} width={5} height={H - TOP - 20} fill="#D4A853" />

        {/* Fret lines */}
        {fretNumbers.map((_, i) => {
          const x = LEFT + (i + 1) * FRET_W;
          return (
            <line
              key={i}
              x1={x} y1={TOP}
              x2={x} y2={H - 20}
              stroke="#5C4A2A"
              strokeWidth={i === frets - 1 ? 0 : 1.5}
            />
          );
        })}

        {/* Fret position dots */}
        {fretNumbers.map((fret, i) => {
          if (!dotFrets.includes(fret)) return null;
          const x = LEFT + i * FRET_W + FRET_W / 2;
          const y = H - 8;
          return (
            <circle key={`dot-${fret}`} cx={x} cy={y} r={4} fill="#5C4A2A" />
          );
        })}

        {/* Strings */}
        {stringNames.map((s, si) => {
          const y = TOP + si * STRING_H;
          return (
            <g key={s}>
              <line
                x1={LEFT} y1={y}
                x2={W - 20} y2={y}
                stroke="#C0A060"
                strokeWidth={si === 3 ? 3 : si === 2 ? 2.5 : si === 1 ? 2 : 1.5}
              />
              {/* Open note label */}
              <text
                x={LEFT - 10} y={y + 4}
                textAnchor="middle"
                fontSize="11"
                fontFamily="Space Mono, monospace"
                fill="#FFE135"
                fontWeight="700"
              >
                {openNotes[si]}
              </text>
              {/* String number */}
              <text
                x={LEFT - 30} y={y + 4}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Inter, sans-serif"
                fill="#888"
              >
                {si + 1}
              </text>
            </g>
          );
        })}

        {/* Fret numbers */}
        {fretNumbers.map((fret, i) => {
          const x = LEFT + i * FRET_W + FRET_W / 2;
          return (
            <text
              key={`fn-${fret}`}
              x={x} y={H - 5}
              textAnchor="middle"
              fontSize="9"
              fontFamily="Space Mono, monospace"
              fill="#888"
            >
              {fret}
            </text>
          );
        })}

        {/* Highlighted notes */}
        {notes.map((note, ni) => {
          const si = note.string - 1; // 1-indexed
          const fi = note.fret - startFret - 1;
          if (fi < 0 || fi >= frets) return null;
          const x = LEFT + fi * FRET_W + FRET_W / 2;
          const y = TOP + si * STRING_H;
          const color = note.color || '#FFE135';
          const textColor = color === '#FFE135' || color === '#2ECC71' ? '#0D0D0D' : '#FFFFFF';

          return (
            <g key={ni}>
              <circle cx={x} cy={y} r={11} fill={color} />
              <text
                x={x} y={y + 4}
                textAnchor="middle"
                fontSize="10"
                fontFamily="Outfit, sans-serif"
                fontWeight="700"
                fill={textColor}
              >
                {note.label || note.fret}
              </text>
            </g>
          );
        })}

        {/* Open string dots */}
        {/* Shown as small circles before the nut */}
      </svg>
    </div>
  );
}

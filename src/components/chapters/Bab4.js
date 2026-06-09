import FretboardDiagram from '@/components/FretboardDiagram';

export default function Bab4() {
  // C Major Scale: C-D-E-F-G-A-B-C
  // On bass 4-string, starting from A string fret 3 (C)
  const cMajorNotes = [
    { string: 2, fret: 3, label: 'C', color: '#FFE135' },  // A string fret 3
    { string: 2, fret: 5, label: 'D', color: '#2ECC71' },  // A string fret 5
    { string: 1, fret: 2, label: 'E', color: '#3498DB' },  // D string fret 2
    { string: 1, fret: 3, label: 'F', color: '#9B59B6' },  // D string fret 3
    { string: 1, fret: 5, label: 'G', color: '#E74C3C' },  // D string fret 5
    { string: 4, fret: 2, label: 'A', color: '#F39C12' },  // Wait - let me re-map
  ];

  // Proper 4-string bass: string 4=E, 3=A, 2=D, 1=G
  const cMajorBass = [
    { string: 3, fret: 3, label: 'C', color: '#FFE135' },  // A string fret 3
    { string: 3, fret: 5, label: 'D', color: '#2ECC71' },
    { string: 2, fret: 2, label: 'E', color: '#3498DB' },  // D string fret 2
    { string: 2, fret: 3, label: 'F', color: '#9B59B6' },
    { string: 2, fret: 5, label: 'G', color: '#E74C3C' },
    { string: 1, fret: 2, label: 'A', color: '#F39C12' },  // G string fret 2
    { string: 1, fret: 4, label: 'B', color: '#1ABC9C' },
    { string: 1, fret: 5, label: 'C', color: '#FFE135' },
  ];

  const gMajorBass = [
    { string: 3, fret: 10, label: 'G', color: '#FFE135' },
    { string: 3, fret: 12, label: 'A', color: '#2ECC71' },
    { string: 2, fret: 9, label: 'B', color: '#3498DB' },
    { string: 2, fret: 10, label: 'C', color: '#9B59B6' },
    { string: 2, fret: 12, label: 'D', color: '#E74C3C' },
    { string: 1, fret: 9, label: 'E', color: '#F39C12' },
    { string: 1, fret: 11, label: 'F#', color: '#1ABC9C' },
    { string: 1, fret: 12, label: 'G', color: '#FFE135' },
  ];

  const aMinorBass = [
    { string: 3, fret: 0, label: 'A', color: '#FFE135' },
    { string: 3, fret: 2, label: 'B', color: '#2ECC71' },
    { string: 3, fret: 3, label: 'C', color: '#3498DB' },
    { string: 3, fret: 5, label: 'D', color: '#9B59B6' },
    { string: 2, fret: 2, label: 'E', color: '#E74C3C' },
    { string: 2, fret: 3, label: 'F', color: '#F39C12' },
    { string: 2, fret: 5, label: 'G', color: '#1ABC9C' },
    { string: 1, fret: 2, label: 'A', color: '#FFE135' },
  ];

  return (
    <>
      <div className="section">
        <h2 className="section-title">4.1 Rumus Tangga Nada Mayor</h2>
        <p>
          Tangga nada mayor tersusun dari 8 nada (1 oktaf) dengan pola interval yang tetap.
          Interval diukur dalam <strong>tone (T)</strong> dan <strong>semitone (S)</strong> —
          masing-masing setara dengan 2 fret dan 1 fret di bass.
        </p>
        <div className="highlight-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['1', 'T', '2', 'T', '3', 'S', '4', 'T', '5', 'T', '6', 'T', '7', 'S', '8'].map((item, i) => (
              <div
                key={i}
                style={{
                  background: item === 'T' || item === 'S' ? 'transparent' : '#FFE135',
                  color: item === 'T' || item === 'S' ? '#888' : '#0D0D0D',
                  border: item === 'T' || item === 'S' ? '1px dashed #CCC' : 'none',
                  borderRadius: 8,
                  padding: item === 'T' || item === 'S' ? '6px 10px' : '10px 14px',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: item === 'T' || item === 'S' ? 400 : 800,
                  fontSize: item === 'T' || item === 'S' ? '0.8rem' : '1.1rem',
                  minWidth: 36,
                  textAlign: 'center',
                }}
              >
                {item === 'T' ? '—T—' : item === 'S' ? '—S—' : item}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 12, color: '#666', fontSize: '0.9rem', textAlign: 'center' }}>
            T = Tone (2 fret) · S = Semitone (1 fret) · Rumus: T-T-S-T-T-T-S
          </p>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">4.2 Rumus Tangga Nada Minor (Natural)</h2>
        <div className="highlight-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['1', 'T', '2', 'S', '3', 'T', '4', 'T', '5', 'S', '6', 'T', '7', 'T', '8'].map((item, i) => (
              <div
                key={i}
                style={{
                  background: item === 'T' || item === 'S' ? 'transparent' : '#3498DB',
                  color: item === 'T' || item === 'S' ? '#888' : '#FFFFFF',
                  border: item === 'T' || item === 'S' ? '1px dashed #CCC' : 'none',
                  borderRadius: 8,
                  padding: item === 'T' || item === 'S' ? '6px 10px' : '10px 14px',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: item === 'T' || item === 'S' ? 400 : 800,
                  fontSize: item === 'T' || item === 'S' ? '0.8rem' : '1.1rem',
                  minWidth: 36,
                  textAlign: 'center',
                }}
              >
                {item === 'T' ? '—T—' : item === 'S' ? '—S—' : item}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 12, color: '#666', fontSize: '0.9rem', textAlign: 'center' }}>
            Rumus Minor Natural: T-S-T-T-S-T-T
          </p>
        </div>

        <div className="table-wrapper" style={{ marginTop: 24 }}>
          <table>
            <thead><tr><th>Scale</th><th>Nada-nada</th><th>Rumus</th><th>Karakter</th></tr></thead>
            <tbody>
              {[
                ['C Major', 'C D E F G A B C', 'T-T-S-T-T-T-S', 'Cerah, gembira, terang'],
                ['G Major', 'G A B C D E F# G', 'T-T-S-T-T-T-S', 'Hangat, bersemangat'],
                ['D Major', 'D E F# G A B C# D', 'T-T-S-T-T-T-S', 'Kuat, heroik'],
                ['A Minor', 'A B C D E F G A', 'T-S-T-T-S-T-T', 'Sedih, dramatis, gelap'],
                ['E Minor', 'E F# G A B C D E', 'T-S-T-T-S-T-T', 'Misterius, melankolis'],
                ['D Minor', 'D E F G A B♭ C D', 'T-S-T-T-S-T-T', 'Berat, dalam'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span className="font-mono" style={{ fontSize: '0.85rem' }}>{row[1]}</span></td>
                  <td><span className="badge badge-black" style={{ fontSize: '0.7rem' }}>{row[2]}</span></td>
                  <td style={{ color: '#888', fontSize: '0.85rem' }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">4.3 Diagram Fretboard — C Major Scale</h2>
        <FretboardDiagram
          title="C Major Scale — Posisi Open (Fret 0–5)"
          notes={cMajorBass}
          frets={7}
          startFret={0}
        />
        <div className="notation-block">
          <p className="notation-label">C Major Scale — Tab Notation</p>
          <pre className="notation-code">{`G |--2--4--5--|
D |--2--3--5--|
A |--3--5-----|
E |-----------|
     C  D  E  F  G  A  B  C
     1  2  3  4  5  6  7  8`}</pre>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">4.4 Diagram Fretboard — G Major Scale</h2>
        <FretboardDiagram
          title="G Major Scale — Posisi Fret 9–12"
          notes={gMajorBass}
          frets={6}
          startFret={8}
        />
        <div className="notation-block">
          <p className="notation-label">G Major Scale — Tab Notation</p>
          <pre className="notation-code">{`G |--9--11--12--|
D |--9--10--12--|
A |--10--12-----|
E |-------------|
     G   A   B   C   D   E  F#  G`}</pre>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">4.5 Diagram Fretboard — A Minor Scale</h2>
        <FretboardDiagram
          title="A Natural Minor Scale — Posisi Open (Fret 0–5)"
          notes={aMinorBass}
          frets={7}
          startFret={0}
        />
        <div className="notation-block">
          <p className="notation-label">A Minor Scale — Tab Notation</p>
          <pre className="notation-code">{`G |--2--|
D |--2--3--5--|
A |--0--2--3--5--|
E |-------------|
     A   B   C   D   E   F   G   A`}</pre>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">4.6 Latihan Naik Turun Scale</h2>
        <div className="exercise-box">
          <p className="exercise-title">Latihan Scale Ascending & Descending <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <p>Mainkan C Major scale naik (ascending) lalu turun (descending):</p>
            <div className="exercise-notation">
{`Ascending:   C  D  E  F  G  A  B  C
             3  5  2  3  5  2  4  5  (fret)
             A  A  D  D  D  G  G  G  (senar)

Descending:  C  B  A  G  F  E  D  C
             5  4  2  5  3  2  5  3  (fret)
             G  G  G  D  D  D  A  A  (senar)

Ulangi 4x ascending + 4x descending tanpa berhenti
Target: tidak ada suara mati saat berpindah senar`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan Scale in 3rds <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <p>Mainkan scale dengan lompatan interval terts (setiap 3 nada):</p>
            <div className="exercise-notation">
{`C Major in 3rds: C-E, D-F, E-G, F-A, G-B, A-C, B-D, C
Berguna untuk: membangun sense harmoni dan terts interval`}
            </div>
          </div>
        </div>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — Hafal Bentuk, Bukan Fret</p>
            <p className="callout-body">
              Kunci memahami scale di bass adalah menghafalkan <strong>pola/bentuk jari</strong>,
              bukan nomor fret. Jika kamu tahu bentuk C Major, kamu tinggal menggeser posisi untuk
              mendapatkan G Major, D Major, dst. Ini disebut "moveable shape" — sangat powerful!
            </p>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 4</p>
        <ul className="summary-list">
          <li>Mayor scale: rumus T-T-S-T-T-T-S (terdengar cerah dan gembira)</li>
          <li>Minor natural scale: rumus T-S-T-T-S-T-T (terdengar sedih dan dramatik)</li>
          <li>T = Tone = 2 fret, S = Semitone = 1 fret</li>
          <li>C Major: C-D-E-F-G-A-B-C dimulai dari fret 3 senar A</li>
          <li>A Minor: A-B-C-D-E-F-G-A dimulai dari open senar A</li>
          <li>Hafalkan pola/bentuk jari, bukan nomor fret (moveable shape)</li>
          <li>Latihan naik-turun scale setiap hari minimal 10 menit dengan metronome</li>
        </ul>
      </div>
    </>
  );
}

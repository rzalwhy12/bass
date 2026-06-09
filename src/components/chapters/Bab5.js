export default function Bab5() {
  return (
    <>
      <div className="section">
        <h2 className="section-title">5.1 Apa Itu Chord?</h2>
        <p>
          <strong>Chord</strong> adalah gabungan tiga atau lebih nada yang dimainkan bersamaan,
          menghasilkan harmoni tertentu. Chord adalah "bahasa" yang dipakai gitaris dan keyboardist
          untuk menentukan arah musik.
        </p>
        <div className="info-cards">
          {[
            { icon: '🎸', title: 'Major Chord', body: 'Terdengar cerah dan gembira. Contoh: C major, G major, D major. Rumus: Root + 3rd major + 5th (1-3-5).' },
            { icon: '😢', title: 'Minor Chord', body: 'Terdengar sedih dan dramatis. Contoh: Am, Em, Dm. Rumus: Root + 3rd minor + 5th (1-♭3-5).' },
            { icon: '🔥', title: 'Dominant 7th', body: 'Terdengar tegang, blues. Contoh: G7, C7. Rumus: Root + 3rd + 5th + ♭7th (1-3-5-♭7).' },
            { icon: '😌', title: 'Major 7th', body: 'Terdengar smooth, jazz. Contoh: Cmaj7. Rumus: Root + 3rd + 5th + 7th (1-3-5-7).' },
          ].map((c) => (
            <div key={c.title} className="info-card">
              <div className="info-card-icon">{c.icon}</div>
              <p className="info-card-title">{c.title}</p>
              <p className="info-card-body">{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">5.2 Root Note — Fondasi Bass</h2>
        <p>
          <strong>Root note</strong> adalah nada pertama dan paling mendasar dari sebuah chord.
          Jika ada chord C major, root note-nya adalah C. Jika Am, root note-nya A.
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Aturan Emas Bass #1</p>
            <p className="callout-body">
              <strong>Selalu mulai dari root note!</strong> Sebagai bassist pemula, tugas utamamu
              adalah memainkan root note setiap chord tepat pada ketukan 1. Ini saja sudah
              menciptakan fondasi yang solid untuk band.
            </p>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>Chord</th><th>Root Note</th><th>Lokasi di Bass</th><th>Fret (senar A)</th></tr></thead>
            <tbody>
              {[
                ['C major / Cm', 'C', 'Senar A, fret 3', '3'],
                ['D major / Dm', 'D', 'Senar A, fret 5 atau open senar D', '5 atau open D'],
                ['E major / Em', 'E', 'Open senar E atau senar A fret 7', 'open E'],
                ['F major / Fm', 'F', 'Senar E, fret 1', '(senar E) fret 1'],
                ['G major / Gm', 'G', 'Senar E, fret 3 atau senar A, fret 10', '3 (senar E)'],
                ['A major / Am', 'A', 'Open senar A atau senar E, fret 5', 'open A'],
                ['B major / Bm', 'B', 'Senar A, fret 2', '2 (senar A)'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: '#FFE135', fontSize: '1.1rem' }}>{row[1]}</span></td>
                  <td>{row[2]}</td>
                  <td><span className="badge badge-black">{row[3]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">5.3 Membaca Chord Chart</h2>
        <p>
          Chord chart adalah notasi sederhana yang menunjukkan urutan chord dalam sebuah lagu.
          Sebagai bassist, kamu membaca chord chart dan menentukan sendiri bassline berdasarkan
          root note dan feel yang diinginkan.
        </p>
        <div className="notation-block">
          <p className="notation-label">Contoh Chord Chart — Lagu Sederhana</p>
          <pre className="notation-code">{`| C     | Am    | F     | G     |  (2x)
| Dm    | G7    | C     | C     |

Cara membaca:
- Setiap | ... | = satu atau dua birama (tergantung kesepakatan)
- Mainkan root note C selama birama 1, Am→A selama birama 2, dst.`}</pre>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">5.4 Progresi Chord — I IV V</h2>
        <p>
          Progresi <strong>I-IV-V</strong> adalah progresi paling klasik dalam musik Western.
          Ia dipakai dalam blues, country, rock n roll, dan banyak lagi.
        </p>

        <div className="subsection">
          <h3 className="subsection-title">I-IV-V dalam C Major</h3>
          <div className="highlight-box">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, textAlign: 'center' }}>
              {[
                { roman: 'I', chord: 'C', root: 'C', desc: 'Tonic — terasa "rumah"', color: '#FFE135' },
                { roman: 'IV', chord: 'F', root: 'F', desc: 'Subdominant — bergerak', color: '#2ECC71' },
                { roman: 'V', chord: 'G', root: 'G', desc: 'Dominant — menegangkan', color: '#E74C3C' },
              ].map((c) => (
                <div key={c.roman} style={{ background: 'white', borderRadius: 12, padding: 16, border: `3px solid ${c.color}` }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.75rem', color: '#888' }}>{c.roman}</div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '2.5rem', color: c.color }}>{c.chord}</div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: '#333', marginBottom: 4 }}>Root: {c.root}</div>
                  <div style={{ fontSize: '0.8rem', color: '#888' }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">I-IV-V dalam G Major</h3>
          <div className="highlight-box">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, textAlign: 'center' }}>
              {[
                { roman: 'I', chord: 'G', root: 'G', color: '#FFE135' },
                { roman: 'IV', chord: 'C', root: 'C', color: '#2ECC71' },
                { roman: 'V', chord: 'D', root: 'D', color: '#E74C3C' },
              ].map((c) => (
                <div key={c.roman} style={{ background: 'white', borderRadius: 12, padding: 16, border: `3px solid ${c.color}` }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.75rem', color: '#888' }}>{c.roman}</div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '2.5rem', color: c.color }}>{c.chord}</div>
                  <div style={{ fontSize: '0.85rem', color: '#333', fontWeight: 600 }}>Root: {c.root}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">5.5 Progresi I-V-vi-IV</h2>
        <p>
          Progresi <strong>I-V-vi-IV</strong> adalah progresi paling populer di musik pop modern.
          Ribuan lagu menggunakan progresi ini! Ini juga disebut "The Axis Progression".
        </p>

        <div className="subsection">
          <h3 className="subsection-title">I-V-vi-IV dalam C Major</h3>
          <div className="highlight-box">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, textAlign: 'center' }}>
              {[
                { roman: 'I', chord: 'C', root: 'C', color: '#FFE135' },
                { roman: 'V', chord: 'G', root: 'G', color: '#2ECC71' },
                { roman: 'vi', chord: 'Am', root: 'A', color: '#3498DB' },
                { roman: 'IV', chord: 'F', root: 'F', color: '#E74C3C' },
              ].map((c) => (
                <div key={c.roman} style={{ background: 'white', borderRadius: 10, padding: 12, border: `2px solid ${c.color}` }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.7rem', color: '#888' }}>{c.roman}</div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '2rem', color: c.color }}>{c.chord}</div>
                  <div style={{ fontSize: '0.75rem', color: '#888' }}>Root: {c.root}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Latihan Praktis — Root Note Bassline</h2>
        <div className="exercise-box">
          <p className="exercise-title">Latihan I-IV-V dalam C Major <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <p>Mainkan root note setiap chord, masing-masing 4 ketukan:</p>
            <div className="exercise-notation">
{`| C (x4) | F (x4) | G (x4) | C (x4) |
  
Senar A fret 3 | Senar E fret 1 | Senar E fret 3 | Senar A fret 3

Tab:
G |-------------------------|
D |-------------------------|
A |--3--3--3--3-------------|--3--3--3--3-|
E |------------1--1--1--1--3--3--3--3-----|`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan I-V-vi-IV dalam G Major <span className="bpm-target">75 BPM</span></p>
          <div className="exercise-content">
            <p>Progresi pop klasik! G - D - Em - C</p>
            <div className="exercise-notation">
{`| G (x4) | D (x4) | Em (x4) | C (x4) |

Senar E fret 3 | open D | Senar A fret 7 | Senar A fret 3

Tab:
G |--------------------------------------|
D |----------0--0--0--0-----------------|
A |--10-----------7--7--7--7--3--3--3--3|
E |--3--3--3--3-------------------------|
   G          D           Em          C`}
            </div>
          </div>
        </div>

        <div className="callout tip">
          <span className="callout-icon">🌟</span>
          <div>
            <p className="callout-title">Lagu yang Menggunakan I-V-vi-IV</p>
            <p className="callout-body">
              Coba mainkan progresi ini dan kamu akan mengenali: "Let It Be" (Beatles), "With or
              Without You" (U2), "Someone Like You" (Adele), "Chasing Cars" (Snow Patrol), dan
              ratusan lagu pop lainnya!
            </p>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 5</p>
        <ul className="summary-list">
          <li>Chord adalah 3+ nada yang dimainkan bersamaan — major, minor, dominant 7th, dll.</li>
          <li>Root note adalah nada pertama chord — fondasi utama bassline</li>
          <li>Aturan emas: selalu mulai dari root note pada ketukan 1</li>
          <li>I-IV-V: progresi klasik blues dan rock (C→F→G, G→C→D, dll.)</li>
          <li>I-V-vi-IV: progresi pop paling populer di dunia</li>
          <li>Chord chart dibaca dari kiri ke kanan, setiap | | adalah satu birama</li>
          <li>Hafalkan posisi root note semua chord di fretboard</li>
        </ul>
      </div>
    </>
  );
}

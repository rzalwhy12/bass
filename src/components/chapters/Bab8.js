import FretboardDiagram from '@/components/FretboardDiagram';

export default function Bab8() {
  // A Minor Pentatonic: A-C-D-E-G
  const aMinorPenta = [
    { string: 3, fret: 0, label: 'A', color: '#FFE135' },
    { string: 3, fret: 3, label: 'C', color: '#2ECC71' },
    { string: 3, fret: 5, label: 'D', color: '#3498DB' },
    { string: 2, fret: 2, label: 'E', color: '#9B59B6' },
    { string: 2, fret: 5, label: 'G', color: '#E74C3C' },
    { string: 1, fret: 2, label: 'A', color: '#FFE135' },
  ];

  // A Blues Scale: A-C-D-D#-E-G
  const aBlues = [
    { string: 3, fret: 0, label: 'A', color: '#FFE135' },
    { string: 3, fret: 3, label: 'C', color: '#2ECC71' },
    { string: 3, fret: 5, label: 'D', color: '#3498DB' },
    { string: 3, fret: 6, label: 'D#', color: '#E74C3C' },  // blue note!
    { string: 2, fret: 2, label: 'E', color: '#9B59B6' },
    { string: 2, fret: 5, label: 'G', color: '#F39C12' },
    { string: 1, fret: 2, label: 'A', color: '#FFE135' },
  ];

  return (
    <>
      <div className="section">
        <h2 className="section-title">8.1 Pentatonic Scale</h2>
        <p>
          <strong>Pentatonic scale</strong> adalah tangga nada dengan 5 nada (penta = lima).
          Ini adalah scale yang paling sering digunakan dalam musik populer — pop, rock, blues,
          funk, country, dan bahkan jazz. Mudah dipelajari namun sangat powerful!
        </p>

        <div className="subsection">
          <h3 className="subsection-title">Pentatonic Major</h3>
          <div className="highlight-box">
            <p style={{ textAlign: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 700, marginBottom: 8 }}>
              Rumus: <span style={{ color: '#FFE135' }}>1 — 2 — 3 — 5 — 6</span>
            </p>
            <p style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
              (Tangga nada mayor dengan not ke-4 dan ke-7 dihilangkan)
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
              {[
                { scale: 'C Pentatonic Major', notes: 'C - D - E - G - A' },
                { scale: 'G Pentatonic Major', notes: 'G - A - B - D - E' },
                { scale: 'A Pentatonic Major', notes: 'A - B - C# - E - F#' },
              ].map((s) => (
                <div key={s.scale} style={{ background: 'white', borderRadius: 10, padding: '12px 16px', border: '2px solid #FFE135', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: '#0D0D0D', marginBottom: 4 }}>{s.scale}</div>
                  <div style={{ fontFamily: 'Space Mono, monospace', color: '#888', fontSize: '0.85rem' }}>{s.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Pentatonic Minor</h3>
          <div className="highlight-box">
            <p style={{ textAlign: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 700, marginBottom: 8 }}>
              Rumus: <span style={{ color: '#3498DB' }}>1 — ♭3 — 4 — 5 — ♭7</span>
            </p>
            <p style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
              (Tangga nada minor dengan not ke-2 dan ke-6 dihilangkan)
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
              {[
                { scale: 'A Pentatonic Minor', notes: 'A - C - D - E - G' },
                { scale: 'E Pentatonic Minor', notes: 'E - G - A - B - D' },
                { scale: 'D Pentatonic Minor', notes: 'D - F - G - A - C' },
              ].map((s) => (
                <div key={s.scale} style={{ background: 'white', borderRadius: 10, padding: '12px 16px', border: '2px solid #3498DB', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: '#0D0D0D', marginBottom: 4 }}>{s.scale}</div>
                  <div style={{ fontFamily: 'Space Mono, monospace', color: '#888', fontSize: '0.85rem' }}>{s.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <FretboardDiagram
          title="A Minor Pentatonic Scale — Posisi Open"
          notes={aMinorPenta}
          frets={7}
          startFret={0}
        />
      </div>

      <div className="section">
        <h2 className="section-title">8.2 Blues Scale</h2>
        <p>
          <strong>Blues scale</strong> adalah pentatonic minor yang ditambah satu nada ekstra:
          the <strong>"blue note"</strong> (♭5 atau #4). Nada ini memberikan karakter "blues"
          yang khas — terdengar "bending", "cry", atau "wailing".
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">The Blue Note</p>
            <p className="callout-body">
              Rumus Blues Scale: <strong>1 — ♭3 — 4 — ♭5 — 5 — ♭7</strong><br />
              Note ♭5 (atau #4) = the "blue note" — inilah yang membuat blues terdengar seperti blues!
            </p>
          </div>
        </div>
        <FretboardDiagram
          title="A Blues Scale — Posisi Open (Blue Note = D#/Eb di fret 6)"
          notes={aBlues}
          frets={7}
          startFret={0}
        />
      </div>

      <div className="section">
        <h2 className="section-title">8.3 Mode-Mode Utama</h2>
        <p>
          <strong>Mode</strong> adalah variasi dari tangga nada mayor yang dimulai dari derajat
          yang berbeda. Ada 7 mode, tapi bassist perlu fokus pada 3 yang paling umum dipakai:
        </p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Mode</th><th>Derajat Mayor</th><th>Rumus</th><th>Karakter</th><th>Dipakai di</th></tr>
            </thead>
            <tbody>
              {[
                ['Ionian', 'I (mayor biasa)', 'T-T-S-T-T-T-S', 'Cerah, gembira', 'Pop, rock, semua genre'],
                ['Dorian', 'II (minor dengan maj6)', 'T-S-T-T-T-S-T', 'Sedih tapi ada harapan, funky', 'Jazz, funk, soul, R&B'],
                ['Phrygian', 'III', 'S-T-T-T-S-T-T', 'Sangat gelap, eksotis, Spanyol', 'Metal, flamenco'],
                ['Lydian', 'IV (mayor dengan #4)', 'T-T-T-S-T-T-S', 'Dreamy, floaty, futuristik', 'Film scoring, jazz fusion'],
                ['Mixolydian', 'V (mayor dengan ♭7)', 'T-T-S-T-T-S-T', 'Blues, rock, funky', 'Blues, rock, funk, jazz'],
                ['Aeolian', 'VI (minor biasa)', 'T-S-T-T-S-T-T', 'Sedih, gelap, dramatis', 'Rock, metal, ballad'],
                ['Locrian', 'VII', 'S-T-T-S-T-T-T', 'Sangat tidak stabil, dissonant', 'Metal, avant-garde'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong style={{ color: '#FFE135' }}>{row[0]}</strong></td>
                  <td style={{ fontSize: '0.85rem' }}>{row[1]}</td>
                  <td><span className="font-mono" style={{ fontSize: '0.75rem', color: '#2ECC71' }}>{row[2]}</span></td>
                  <td style={{ fontSize: '0.85rem' }}>{row[3]}</td>
                  <td style={{ fontSize: '0.8rem', color: '#888' }}>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Fokus: Dorian Mode</h3>
          <p>
            Dorian adalah mode yang paling berguna untuk bassist. Dipakai oleh James Brown, Jaco
            Pastorius, Flea (RHCP), Marcus Miller, dan hampir semua bassist funk/jazz/R&B.
          </p>
          <div className="notation-block">
            <p className="notation-label">D Dorian Scale (D-E-F-G-A-B-C-D)</p>
            <pre className="notation-code">{`D Dorian = C Major scale dimulai dari D

G |--2--4--|
D |--0--2--3--5--|
A |--0--2--3--5--|
E |-------------|
    D  E  F  G  A  B  C  D

Karakter: minor tapi dengan major 6th (B) — terasa "cool" dan "funky"!`}</pre>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Fokus: Mixolydian Mode</h3>
          <p>
            Mixolydian = mayor scale dengan ♭7. Sangat umum di blues dan rock. Jika ada chord
            dominant 7 (G7, C7, A7), mainkan Mixolydian dari root chord tersebut!
          </p>
          <div className="notation-block">
            <p className="notation-label">G Mixolydian Scale (G-A-B-C-D-E-F-G)</p>
            <pre className="notation-code">{`G Mixolydian = C Major scale dimulai dari G

G |--4--5--|
D |--3--5--|
A |--3--5--|
E |--3--|
    G  A  B  C  D  E  F  G
(Note F natural, bukan F# — inilah yang membuat mixolydian terasa "bluesy"!)`}</pre>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Latihan Improvisasi Sederhana</h2>
        <div className="exercise-box">
          <p className="exercise-title">Improvisasi dengan A Minor Pentatonic <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Backing track: Am groove (kick on 1&3, snare on 2&4)
Scale yang dipakai: A Minor Pentatonic (A-C-D-E-G)

Langkah:
1. Mainkan root (A) selama 2 bar — rasakan groove
2. Tambahkan C (fret 3 senar A) — variasikan kapan dimainkan
3. Tambahkan D dan E — buat pola melodi sederhana
4. Coba mainkan scale naik dari A ke G (fret 5 senar D)
5. Kembali ke A sebagai "home"

Contoh improvisasi sederhana:
A |--0--3--5--3--0--3--5--0--|  (Am pentatonic lick)
   A  C  D  C  A  C  D  A`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Blues Lick dasar <span className="bpm-target">75 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Key: A Blues | Classic blues lick

A |--0--3--5--6--5--|
    A  C  D  Eb  D
         ^ ^ Blue note! (Eb)

Variasi:
A |--0-h3-5-6-5-3-0--|  (dengan hammer-on)`}
            </div>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 8</p>
        <ul className="summary-list">
          <li>Pentatonic major: 1-2-3-5-6 (5 nada dari mayor scale)</li>
          <li>Pentatonic minor: 1-♭3-4-5-♭7 (paling populer untuk improvisasi)</li>
          <li>Blues scale = pentatonic minor + ♭5 (blue note) — khas blues!</li>
          <li>7 mode berasal dari satu mayor scale yang dimulai dari derajat berbeda</li>
          <li>Dorian: minor funky — wajib untuk funk, jazz, R&B</li>
          <li>Mixolydian: mayor dengan ♭7 — cocok untuk blues dan rock</li>
          <li>Mulai improvisasi dengan pentatonic minor dulu, lalu tambahkan blue note</li>
        </ul>
      </div>
    </>
  );
}

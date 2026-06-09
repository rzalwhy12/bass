export default function Bab9() {
  return (
    <>
      <div className="section">
        <h2 className="section-title">9.1 Arpeggio — Chord yang Dimainkan Satu per Satu</h2>
        <p>
          <strong>Arpeggio</strong> adalah nada-nada sebuah chord yang dimainkan satu demi satu
          (bukan bersamaan). Ini adalah teknik yang sangat powerful untuk bassist karena
          menghubungkan melodi dengan harmoni secara elegan.
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Kenapa Arpeggio Penting?</p>
            <p className="callout-body">
              Saat kamu bermain arpeggio, kamu tidak hanya memainkan root note — kamu menceritakan
              keseluruhan chord kepada pendengar! Ini membuat bassline jauh lebih kaya dan
              harmonik. Bassist jazz hampir selalu menggunakan arpeggio dalam walking bass.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">9.2 Jenis-Jenis Arpeggio</h2>

        <div className="subsection">
          <h3 className="subsection-title">Arpeggio Mayor (1 — 3 — 5)</h3>
          <div className="notation-block">
            <p className="notation-label">C Major Arpeggio</p>
            <pre className="notation-code">{`Nada: C - E - G - C (oktaf)
Interval: Root - Major 3rd - Perfect 5th - Oktaf

Tab (starting from A string fret 3):
G |--5--|
D |--2--|
A |--3--|      (C - E - G - C)
E |-----|

Ascending:  C(3A) - E(2D) - G(5D) - C(5G)
Descending: C(5G) - G(5D) - E(2D) - C(3A)`}</pre>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Arpeggio Minor (1 — ♭3 — 5)</h3>
          <div className="notation-block">
            <p className="notation-label">A Minor Arpeggio</p>
            <pre className="notation-code">{`Nada: A - C - E - A (oktaf)
Interval: Root - Minor 3rd - Perfect 5th - Oktaf

Tab (starting from open A string):
G |--2--|
D |--2--|
A |--0--|      (A - C - E - A)
E |-----|

Ascending:  A(0A) - C(3A) - E(2D) - A(2G)
Descending: A(2G) - E(2D) - C(3A) - A(0A)`}</pre>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Arpeggio Dominant 7th (1 — 3 — 5 — ♭7)</h3>
          <div className="notation-block">
            <p className="notation-label">G7 Arpeggio</p>
            <pre className="notation-code">{`Nada: G - B - D - F - G
Interval: Root - Major 3rd - 5th - Minor 7th - Oktaf

Tab (G senar E fret 3):
G |--4--|
D |--5--|
A |--5--|
E |--3--|      (G - B - D - F - G)

Terdengar sangat "jazzy" dan tegang — selalu resolusi ke chord berikutnya!`}</pre>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>Arpeggio</th><th>Formula</th><th>Karakter</th><th>Contoh Chord</th></tr></thead>
            <tbody>
              {[
                ['Major', '1-3-5', 'Cerah, stabil', 'C, G, D, F, A, Bb'],
                ['Minor', '1-♭3-5', 'Gelap, sedih tapi stabil', 'Am, Em, Dm, Bm'],
                ['Dominant 7', '1-3-5-♭7', 'Tegang, blues, resolusi', 'G7, C7, D7, A7'],
                ['Major 7', '1-3-5-7', 'Smooth, jazzy, dreamy', 'Cmaj7, Fmaj7, Gmaj7'],
                ['Minor 7', '1-♭3-5-♭7', 'Jazzy minor, cool', 'Am7, Em7, Dm7'],
                ['Diminished', '1-♭3-♭5', 'Sangat tegang, dark', 'Bdim, Gdim'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span className="font-mono" style={{ color: '#FFE135', fontSize: '0.85rem' }}>{row[1]}</span></td>
                  <td>{row[2]}</td>
                  <td style={{ color: '#888', fontSize: '0.85rem' }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">9.3 Walking Bass Dasar</h2>
        <p>
          <strong>Walking bass</strong> adalah teknik bermain bassline yang bergerak seperti
          "berjalan" — mengisi setiap ketukan dengan not yang menghubungkan satu chord ke chord
          berikutnya. Ini adalah ciri khas jazz bass!
        </p>
        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Prinsip Walking Bass</p>
            <p className="callout-body">
              1. <strong>Ketukan 1</strong>: selalu root note dari chord saat ini<br />
              2. <strong>Ketukan 2 & 3</strong>: nada dari arpeggio chord (3rd, 5th, 7th)<br />
              3. <strong>Ketukan 4</strong>: "approach note" — satu langkah menuju root chord berikutnya<br />
              Approach note bisa dari atas (chromatic) atau bawah (skala).
            </p>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Walking Bass: Progression ii-V-I di C</h3>
          <div className="notation-block">
            <p className="notation-label">Dm7 - G7 - Cmaj7 (Jazz ii-V-I in C)</p>
            <pre className="notation-code">{`| Dm7        | G7         | Cmaj7      | Cmaj7      |

Dm7: D - F - A - C# (approach)
G7:  G - B - D - C  (chromatic approach to C)
Cmaj7: C - E - G - A

Tab:
A |--5--8--7-----|--10---9--7------|--8-----------| 
E |-------------|-----------------|----------8-10-|
D |-------------|----5--3---------|--5--7---------|
   D   F  A  C#  G   B  D  C     C   E  G  A
   1   2  3  4   1   2  3  4     1   2  3  4`}</pre>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">9.4 Walking Bass: 12-Bar Blues</h2>
        <p>
          12-Bar Blues adalah struktur harmoni paling ikonik dalam sejarah musik. Setiap bassist
          wajib bisa memainkan walking bass di atas 12-bar blues!
        </p>
        <div className="notation-block">
          <p className="notation-label">12-Bar Blues in A — Walking Bass</p>
          <pre className="notation-code">{`Key: A | Tempo: ♩=80 | 12 bar, setiap chord 1 bar

Bar  1: A7   | A - C# - E - G  |
Bar  2: A7   | A - E  - G - C# |
Bar  3: A7   | A - C# - E - G  |
Bar  4: A7   | A - G  - E - C# |
Bar  5: D7   | D - F# - A - C  |
Bar  6: D7   | D - A  - C - F# |
Bar  7: A7   | A - C# - E - G  |
Bar  8: A7   | A - E  - G - C# |
Bar  9: E7   | E - G# - B - D  |
Bar 10: D7   | D - F# - A - C  |
Bar 11: A7   | A - C# - E - G  |
Bar 12: E7   | E - G# - B - D  |  (turnaround → back to bar 1)

Setiap birama = 4 quarter note walking bass`}</pre>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan Walking Bass Sederhana <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Mulai dari 2 chord saja: C dan F (4 ketukan masing-masing)

| C              | F              | C              | G7             |
  C - E - G - B    F - A - C - E    E - G - B - D    G - B - D - F

Tab:
A |--3--2--0-----|--1--0--------|--2--0--------|
E |-------3--2---|--------1--0--|----------3---|
   C   E  G  B    F  A  C  E    C  E  G  B

(B adalah chromatic approach ke F | E approach ke C)`}
            </div>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 9</p>
        <ul className="summary-list">
          <li>Arpeggio = nada-nada chord dimainkan satu per satu</li>
          <li>Mayor arpeggio: 1-3-5, Minor: 1-♭3-5, Dominant 7: 1-3-5-♭7</li>
          <li>Walking bass: setiap ketukan diisi not — 1=root, 2&3=arpeggio, 4=approach</li>
          <li>Approach note: satu langkah dari root chord berikutnya (kromatik atau skala)</li>
          <li>ii-V-I adalah progresi jazz paling fundamental: Dm7-G7-Cmaj7 (di kunci C)</li>
          <li>12-bar blues: 3 chord (I7, IV7, V7) dalam pola 12 bar yang berulang</li>
          <li>Latihan walking bass di 60 BPM dulu, fokus pada coneksi antar chord yang mulus</li>
        </ul>
      </div>
    </>
  );
}

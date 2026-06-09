export default function Bab11() {
  return (
    <>
      <div className="section">
        <h2 className="section-title">11.1 Apa Itu Slap Bass?</h2>
        <p>
          <strong>Slap bass</strong> adalah teknik bermain yang menggunakan <strong>thumb (ibu jari)
          </strong> untuk memukul senar (slap) dan <strong>jari telunjuk/tengah</strong> untuk
          mencabut senar ke atas (pop). Hasilnya adalah suara perkusif yang khas — "THWACK" dan "SNAP"!
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Siapa yang Menciptakan Slap Bass?</p>
            <p className="callout-body">
              <strong>Larry Graham</strong> dari Sly & the Family Stone dianggap sebagai bapak
              slap bass. Ia mengembangkan teknik ini di akhir 1960-an sebagai pengganti drum ketika
              band tidak punya drummer. Kini slap bass identik dengan funk!
            </p>
          </div>
        </div>
        <div className="callout warning">
          <span className="callout-icon">⚠️</span>
          <div>
            <p className="callout-title">Sebelum Belajar Slap...</p>
            <p className="callout-body">
              Pastikan kamu sudah menguasai teknik dasar (finger style, muting, groove) dengan baik
              sebelum belajar slap. Slap tanpa timing yang baik akan terdengar buruk. Master timing
              dulu, baru teknik!
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">11.2 Teknik Thumb (Slap)</h2>
        <p>
          <strong>Thumb slap</strong> adalah gerakan memukul senar dengan bagian sisi ibu jari
          (sendi pertama ibu jari). Gerakan berasal dari pergelangan tangan yang berputar
          (rotasi), bukan dari lengan.
        </p>
        <div className="subsection">
          <h3 className="subsection-title">Cara Melakukan Thumb Slap</h3>
          <ol>
            <li>Posisikan ibu jari sejajar dengan senar (tegak lurus dengan fretboard)</li>
            <li>Gerakan berasal dari <strong>rotasi pergelangan tangan</strong> — seperti memutar kenop pintu</li>
            <li>Pukul senar E atau A dengan sisi sendi pertama ibu jari</li>
            <li>Setelah memukul, <strong>rebound</strong> — ibu jari langsung balik ke posisi awal</li>
            <li>Senar harus memantul ke fretboard untuk menghasilkan bunyi "THWACK"</li>
          </ol>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Latihan Thumb Dasar <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Notasi: T = Thumb slap
E |--T--T--T--T--|  (Quarter note, open E)
    1   2   3   4
    
Target: suara konsisten "thwack" setiap pukulan
Jika ada buzz: kurangi tekanan, perbaiki sudut ibu jari

Lanjutan:
A |--T--T--T--T--|  (pindah ke senar A)
E |--T--T--T--T--|  (kembali ke E)
(Bergantian, 2 bar masing-masing)`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">11.3 Teknik Pop</h2>
        <p>
          <strong>Pop</strong> adalah teknik mencabut senar ke atas dengan ujung jari telunjuk atau
          tengah. Senar ditarik ke atas lalu dilepas sehingga "SNAP" kembali ke fretboard.
        </p>
        <div className="subsection">
          <h3 className="subsection-title">Cara Melakukan Pop</h3>
          <ol>
            <li>Kaitkan ujung jari telunjuk (atau tengah) di bawah senar G atau D</li>
            <li>Tarik senar ke atas — tegak lurus dengan fretboard</li>
            <li>Lepaskan — senar akan "snap" kembali menghasilkan bunyi tajam</li>
            <li>Pop biasanya dimainkan di senar G atau D (senar yang lebih tipis)</li>
          </ol>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Latihan Pop Dasar <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Notasi: P = Pop
G |--P--P--P--P--|  (Quarter note, open G)
    1   2   3   4

Kombinasi T dan P:
E |--T-----------| (Slap E ketukan 1)
G |------P-------| (Pop G ketukan 3)
    1   2   3   4`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">11.4 Latihan Bertahap</h2>

        <div className="exercise-box" style={{ marginBottom: 16 }}>
          <p className="exercise-title">🟡 Level 1 — T & P Bergantian <span className="bpm-target">65 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Notasi: T=Thumb(E), P=Pop(G)

| T . P . | T . P . |
  1   3     1   3
  
E |--T------T------|
G |------P------P--|
    1   2   3   4
    
Target: suara T dan P sama kuatnya, timing tepat`}
            </div>
          </div>
        </div>

        <div className="exercise-box" style={{ marginBottom: 16 }}>
          <p className="exercise-title">🟠 Level 2 — Slap Pattern dengan Eighth Note <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`| T . T P | T . T P |
  1 + 2 + 3 + 4 +

E |--T---T---T---T---|
G |------P---P-------|
A |------------------|
   1   + 2   + 3   +
   
(T di ketukan 1&2, P di ketukan "+" = off-beat)
Ghost note opsional di antara:
E |--T-x-T-P-T-x-T-P--|
    1 e + a 2 e + a`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">🔴 Level 3 — Octave Slap <span className="bpm-target">80 BPM</span></p>
          <div className="exercise-content">
            <p style={{ color: '#CCC', marginBottom: 8 }}>
              <strong>Octave slap</strong> adalah teknik memainkan root (thumb di senar E/A) dan
              oktaf-nya (pop di senar G/D) secara bergantian. Sangat karakteristik funk!
            </p>
            <div className="exercise-notation">
{`Key: E | Classic Octave Slap Pattern

E string: fret 0 (E) = root
G string: fret 2 (E oktaf atas) = octave

E |--T---T---T---T---|  (open E)
G |------P---P-------|  (fret 2 G = E satu oktaf di atas)
   1   + 2   + 3   +

Full funk pattern:
E |--T-x-T-P-T-x-T-P--|
G |------P-------P----|
   1 e + a 2 e + a
   
Bassists referensi: Mark King (Level 42), Victor Wooten, Flea (RHCP)`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">11.5 Tabel Progress Slap Bass</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Level</th><th>Kemampuan Target</th><th>BPM Target</th><th>Waktu Latihan</th></tr></thead>
            <tbody>
              {[
                ['Level 0 (Pra-slap)', 'Menguasai finger style groove dasar', '80+ BPM', 'Prasyarat'],
                ['Level 1', 'Thumb slap suara konsisten, T-P bergantian', '65 BPM', '2–3 minggu'],
                ['Level 2', 'T-P pattern eighth note, sedikit ghost note', '75 BPM', '3–4 minggu'],
                ['Level 3', 'Octave slap, ghost note, sixteenth pattern', '85 BPM', '4–6 minggu'],
                ['Level 4', 'Slap dalam lagu, kombinasi dengan finger style', '90+ BPM', '2+ bulan'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong style={{ color: '#FFE135' }}>{row[0]}</strong></td>
                  <td>{row[1]}</td>
                  <td><span className="badge badge-black">{row[2]}</span></td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 11</p>
        <ul className="summary-list">
          <li>Slap bass = thumb slap (T) + pop (P) — teknik perkusif khas funk</li>
          <li>Thumb slap: rotasi pergelangan tangan, sendi ibu jari memukul senar E atau A</li>
          <li>Pop: cabut senar G atau D ke atas dengan ujung jari telunjuk</li>
          <li>Level 1: T dan P bergantian, quarter note, 65 BPM</li>
          <li>Level 2: eighth note T-P pattern dengan ghost note</li>
          <li>Level 3: octave slap (root + oktaf bergantian) — ciri khas funk slap</li>
          <li>Kuasai timing & finger style dulu sebelum belajar slap</li>
        </ul>
      </div>
    </>
  );
}

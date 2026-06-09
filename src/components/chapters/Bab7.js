export default function Bab7() {
  return (
    <>
      <div className="section">
        <h2 className="section-title">7.1 Hammer-On (HO)</h2>
        <p>
          <strong>Hammer-on</strong> adalah teknik memainkan not kedua tanpa dipetik oleh tangan
          kanan — hanya dengan "memukul" (hammer) fret dengan jari tangan kiri. Hasilnya adalah
          legato yang smooth dan cepat.
        </p>
        <div className="callout tip">
          <span className="callout-icon">💡</span>
          <div>
            <p className="callout-title">Cara Melakukan Hammer-On</p>
            <p className="callout-body">
              1. Petik not pertama (misal: open A).<br />
              2. Tanpa memetik lagi, jatuhkan jari kiri dengan tegas ke fret berikutnya (misal: fret 2).<br />
              3. Suara harus keluar tanpa perlu dipetik! Jika tidak keluar, tekanan jarimu kurang kuat.
            </p>
          </div>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Latihan Hammer-On Dasar <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <pre className="exercise-notation">{`Notasi: h = hammer-on
Tab (senar A):
A |--0-h2-0-h2-0-h2-0-h2--|
    petik . petik . petik .
   (0 = open, h2 = hammer fret 2)

Lanjutan:
A |--0-h2-h3-h5--|  (hammer berantai!)
    petik satu saja, 3 not keluar`}</pre>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Hammer-On dalam Groove</h3>
          <div className="notation-block">
            <p className="notation-label">Contoh groove dengan hammer-on</p>
            <pre className="notation-code">{`| C . h5 . | C . h5 . |  (C = fret 3 senar A, h5 = hammer ke fret 5)
    1       3     1       3
(Hammer-on di ketukan 3 memberi rasa "bounce" pada groove)`}</pre>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">7.2 Pull-Off (PO)</h2>
        <p>
          <strong>Pull-off</strong> adalah kebalikan hammer-on. Dua jari sudah berada di fretboard
          — jari yang lebih tinggi "menarik" senar ke bawah saat diangkat, menghasilkan not yang
          lebih rendah tanpa dipetik kembali.
        </p>
        <div className="exercise-box">
          <p className="exercise-title">Latihan Pull-Off <span className="bpm-target">65 BPM</span></p>
          <div className="exercise-content">
            <pre className="exercise-notation">{`Notasi: p = pull-off
Tab (senar A):
A |--5-p3-5-p3-5-p3-5-p3--|
    petik . petik . 
   (5 = fret 5, p3 = pull-off ke fret 3)

Kombinasi HO + PO (triller):
A |--0-h2-p0-h2-p0--|  (open - hammer 2 - pull 0 - hammer 2 - pull 0)
Ini disebut "trill" - sangat umum di funk dan rock!`}</pre>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">7.3 Slide (Glissando)</h2>
        <p>
          <strong>Slide</strong> adalah teknik memindahkan jari dari satu fret ke fret lain dengan
          tetap menekan senar sambil bergerak. Hasilnya adalah transisi nada yang mulus seperti
          mengerang atau menjerit.
        </p>
        <div className="info-cards">
          {[
            { icon: '↗️', title: 'Slide Up', body: 'Geser jari dari fret rendah ke fret tinggi. Terasa "naik" atau "mengambang ke atas". Notasi: /' },
            { icon: '↘️', title: 'Slide Down', body: 'Geser jari dari fret tinggi ke fret rendah. Terasa "turun" atau "jatuh". Notasi: \\' },
            { icon: '↔️', title: 'Slide Into', body: 'Mulai dari fret tidak tertentu, lalu slide ke nada target. Seperti "approaching note". Notasi: \\ atau /' },
          ].map((c) => (
            <div key={c.title} className="info-card">
              <div className="info-card-icon">{c.icon}</div>
              <p className="info-card-title">{c.title}</p>
              <p className="info-card-body">{c.body}</p>
            </div>
          ))}
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Latihan Slide <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <pre className="exercise-notation">{`Slide up:   A |--3/5-3/5-3/5--|  (slide dari 3 ke 5)
Slide down: A |--5-3-5-3-5-3--|  (slide dari 5 ke 3)

Dalam groove:
A |--3--/5--5--5--|
    C  (slide) G  G
   (Slide ke G memberi rasa energi dan dinamika!)`}</pre>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">7.4 Dead Note (Ghost Note)</h2>
        <p>
          <strong>Dead note</strong> (atau ghost note) adalah not yang dipetik tapi tidak menghasilkan
          pitch yang jelas — suaranya seperti "tuk" atau "chk". Ini sangat penting dalam funk dan
          memberikan tekstur ritme yang kaya.
        </p>
        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — Ghost Note</p>
            <p className="callout-body">
              Cara membuat ghost note: letakkan jari kiri di atas senar (jangan menekan sampai fret,
              hanya menyentuh saja), lalu petik dengan tangan kanan. Hasilnya adalah bunyi perkusif
              tanpa pitch. Ghost note adalah "bumbu rahasia" groove funk!
            </p>
          </div>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Ghost Note Pattern <span className="bpm-target">80 BPM</span></p>
          <div className="exercise-content">
            <pre className="exercise-notation">{`Notasi: x = ghost note, angka = fret biasa

A |--3--x--x--3--x--3--x--x--|
    C  gh gh  C  gh  C  gh gh
    1  e  +   2  e   3  e  +
    
(gh = ghost, Sangat umum di Funk - provides rhythmic texture!)`}</pre>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">7.5 Dynamic Control</h2>
        <p>
          <strong>Dynamic control</strong> adalah kemampuan memvariasikan volume dan intensitas
          not yang dimainkan. Ini adalah perbedaan antara bassist yang "flat" dan bassist yang
          "ekspresif".
        </p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Dinamika</th><th>Simbol</th><th>Cara</th><th>Efek pada Groove</th></tr></thead>
            <tbody>
              {[
                ['Pianissimo', 'pp', 'Petik sangat ringan', 'Sangat tenang, intim'],
                ['Piano', 'p', 'Petik ringan', 'Tenang, lembut — vers, intro'],
                ['Mezzo-forte', 'mf', 'Petik medium', 'Normal, balanced'],
                ['Forte', 'f', 'Petik kuat', 'Kuat, powerful — chorus, climax'],
                ['Accented', '>', 'Petik lebih kuat dari sekitarnya', 'Emphasis, membuat groove berbicara'],
                ['Staccato', '.', 'Not pendek/muted setelah dipetik', 'Perkusif, bouncy, funky'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span style={{ fontFamily: 'Space Mono', fontWeight: 700, color: '#FFE135', fontSize: '1.1rem' }}>{row[1]}</span></td>
                  <td>{row[2]}</td>
                  <td style={{ color: '#888', fontSize: '0.85rem' }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Gabungan Teknik dalam Groove</h2>
        <div className="exercise-box">
          <p className="exercise-title">Advanced Groove dengan Semua Teknik <span className="bpm-target">85 BPM</span></p>
          <div className="exercise-content">
            <pre className="exercise-notation">{`Key: Am | 4/4 | Ghost note + Hammer + Slide

A |--0--x--0-h2--/5--5--x--|
    A  gh  A  B    G   G  gh
    1  e   +  a    3   +  a

Breakdown:
- Open A (ketukan 1): petik kuat (forte)
- Ghost note (e): ringan, perkusif
- Open A lalu hammer ke B: smooth legato
- Slide ke G: ekspresif, naik
- Ghost note di akhir: ritme fill`}</pre>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 7</p>
        <ul className="summary-list">
          <li>Hammer-on: pukul fret dengan jari kiri tanpa dipetik — smooth legato</li>
          <li>Pull-off: tarik jari ke bawah dari fret tinggi ke rendah tanpa dipetik ulang</li>
          <li>Slide: geser jari sepanjang fretboard sambil tetap menekan senar</li>
          <li>Dead/ghost note: sentuh senar tanpa menekan ke fret — bunyi perkusif "tuk"</li>
          <li>Dynamic control: variasi volume (pp, p, mf, f) membuat permainan lebih ekspresif</li>
          <li>Gabungkan semua teknik dalam groove untuk ekspresi maksimal</li>
          <li>Ghost note adalah "rahasia" groove funk yang membuat bassline terasa kaya</li>
        </ul>
      </div>
    </>
  );
}

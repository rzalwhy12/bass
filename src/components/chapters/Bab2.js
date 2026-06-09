export default function Bab2() {
  return (
    <>
      {/* 2.1 Groove */}
      <div className="section">
        <h2 className="section-title">2.1 Apa Itu Groove?</h2>
        <p>
          <strong>Groove</strong> adalah perasaan yang membuat orang ingin bergerak ketika mendengar
          musik. Ini bukan sekadar teori — groove adalah <em>feeling</em> yang tercipta ketika bass
          dan drum bermain bersama dengan presisi dan ekspresi yang tepat.
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Definisi Groove</p>
            <p className="callout-body">
              Groove = <strong>Timing yang presisi</strong> + <strong>Feel yang natural</strong> +{' '}
              <strong>Dinamika yang tepat</strong>. Seorang bassist bisa memainkan nada yang paling
              sederhana sekalipun dan membuatnya terdengar luar biasa jika groove-nya kuat.
            </p>
          </div>
        </div>
        <p>
          Bayangkan kamu mendengar lagu dangdut atau funk yang membuatmu otomatis mengangguk-angguk
          kepala atau mengetuk kaki — itu adalah kekuatan groove!
        </p>
      </div>

      {/* 2.2 Time Signature */}
      <div className="section">
        <h2 className="section-title">2.2 Time Signature (Sukat)</h2>
        <p>
          <strong>Time signature</strong> atau sukat adalah tanda yang memberitahu kita berapa
          ketukan dalam satu birama dan nilai not apa yang dihitung sebagai satu ketukan.
        </p>

        <div className="info-cards">
          {[
            {
              icon: '4/4',
              title: '4/4 — Most Common',
              body: '4 ketukan per birama, quarter note = 1 ketukan. Ini adalah time signature paling umum di semua genre musik.',
            },
            {
              icon: '3/4',
              title: '3/4 — Waltz',
              body: '3 ketukan per birama. Terdengar seperti musik waltz. Contoh: "My Favorite Things" dari Sound of Music.',
            },
            {
              icon: '6/8',
              title: '6/8 — Compound',
              body: '6 eighth note per birama, terasa seperti 2 kelompok 3. Sering dipakai di musik ballad dan folk.',
            },
            {
              icon: '2/4',
              title: '2/4 — March',
              body: '2 ketukan per birama. Terdengar seperti musik mars. Terasa lebih cepat dan tegas.',
            },
          ].map((c) => (
            <div key={c.title} className="info-card">
              <div className="info-card-icon" style={{ fontFamily: 'Space Mono, monospace', fontSize: '1.5rem', fontWeight: 700, color: '#FFE135' }}>{c.icon}</div>
              <p className="info-card-title">{c.title}</p>
              <p className="info-card-body">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur</p>
            <p className="callout-body">
              Untuk pemula, <strong>fokus pada 4/4</strong> dahulu. Hampir 80% musik pop, rock,
              funk, dan R&B menggunakan 4/4. Setelah kamu nyaman, baru eksplorasi time signature lain.
            </p>
          </div>
        </div>
      </div>

      {/* 2.3 Nilai Not */}
      <div className="section">
        <h2 className="section-title">2.3 Nilai Not (Note Values)</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Nama</th><th>Nilai</th><th>Per Birama (4/4)</th><th>Simbol Teks</th><th>Feel</th></tr>
            </thead>
            <tbody>
              {[
                ['Whole Note (Not Penuh)', '4 ketukan', '1 not', 'o', 'Sangat lambat, mengalir'],
                ['Half Note (Not Setengah)', '2 ketukan', '2 not', 'd', 'Lambat, tenang'],
                ['Quarter Note', '1 ketukan', '4 not', 'q', 'Langkah kaki — most natural'],
                ['Eighth Note', '½ ketukan', '8 not', 'e', 'Lebih ramai, energik'],
                ['Sixteenth Note', '¼ ketukan', '16 not', 's', 'Sangat cepat, funk & slap'],
                ['Triplet', '⅓ ketukan', '12 not', 't', 'Feel shuffle & blues'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span className="badge badge-black">{row[1]}</span></td>
                  <td>{row[2]}</td>
                  <td><span className="font-mono" style={{ fontSize: '1.2rem', color: '#FFE135' }}>{row[3]}</span></td>
                  <td style={{ color: '#888', fontSize: '0.85rem' }}>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Visualisasi dalam 1 Birama 4/4</h3>
          <div className="notation-block">
            <p className="notation-label">Breakdown per Birama</p>
            <pre className="notation-code">{`Birama 4/4:  |  1   2   3   4  |

Quarter:     |  Q   Q   Q   Q  |  (4 not)

Eighth:      |  E E  E E  E E  E E  |  (8 not)
             |  1 +  2 +  3 +  4 +  |

Sixteenth:   | E E E E  E E E E  E E E E  E E E E |
             | 1 e + a  2 e + a  3 e + a  4 e + a |

Counting:    | 1   e   +   a   2   e   +   a ... |`}
            </pre>
          </div>
        </div>
      </div>

      {/* 2.4 Metronome */}
      <div className="section">
        <h2 className="section-title">2.4 Cara Menggunakan Metronome</h2>
        <p>
          <strong>Metronome</strong> adalah alat terpenting selain bass itu sendiri. Metronome
          menghasilkan ketukan yang konstan (BPM = Beats Per Minute) dan melatih kamu untuk bermain
          tepat waktu — sebuah skill yang tidak bisa digantikan oleh apapun.
        </p>

        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Aplikasi Metronome Gratis</p>
            <p className="callout-body">
              📱 <strong>iOS:</strong> Metronome by Soundbrenner, Pro Metronome<br />
              📱 <strong>Android:</strong> Metronome Beats, Pro Metronome<br />
              💻 <strong>Web:</strong> metronome-online.com, Google "metronome"
            </p>
          </div>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Cara Berlatih dengan Metronome</h3>
          <ol>
            <li><strong>Set BPM rendah</strong> (60 BPM untuk pemula). Jangan terburu-buru naik tempo!</li>
            <li><strong>Dengarkan dulu</strong> selama 4 ketukan sebelum mulai bermain.</li>
            <li><strong>Mainkan quarter note</strong> — satu not per ketukan. Pastikan setiap not tepat bersama klik.</li>
            <li><strong>Rekam dirimu</strong> bermain, lalu dengarkan apakah masih tepat di ketukan.</li>
            <li><strong>Naikan BPM</strong> hanya setelah terasa nyaman dan akurat di tempo saat ini.</li>
          </ol>
        </div>
      </div>

      {/* 2.5 Tabel Latihan */}
      <div className="section">
        <h2 className="section-title">2.5 Tabel Latihan Ritme</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Tahap</th><th>BPM</th><th>Durasi</th><th>Nilai Not</th><th>Latihan</th><th>Target</th></tr>
            </thead>
            <tbody>
              {[
                ['Pemula 1', '♩=60', '2 minggu', 'Quarter note', 'E-A-D-G open string bergantian', 'Akurasi 90%'],
                ['Pemula 2', '♩=60', '1 minggu', 'Eighth note', 'E-E-A-A-D-D-G-G', 'Tidak ada gap/rushing'],
                ['Pemula 3', '♩=70', '1 minggu', 'Quarter & Eighth mix', 'Quarter lalu Eighth bergantian', 'Feel natural'],
                ['Pemula 4', '♩=70', '1 minggu', 'Quarter note', 'Pola ritme sederhana', 'Groove mulai terasa'],
                ['Menengah 1', '♩=80', '2 minggu', 'Eighth note', 'Bassline 1-bar sederhana', 'Konsisten 8 bar'],
                ['Menengah 2', '♩=80', '1 minggu', 'Sixteenth note', 'Funk groove dasar', 'Tidak rushing'],
                ['Menengah 3', '♩=90', '2 minggu', 'Mix semua nilai not', 'Groove genre pilihan', 'Natural & grooving'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span className="badge badge-black font-mono">{row[1]}</span></td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td>{row[4]}</td>
                  <td><span className="text-green" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{row[5]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Latihan */}
      <div className="section">
        <h2 className="section-title">Latihan Praktis Bab 2</h2>

        <div className="exercise-box">
          <p className="exercise-title">Latihan 1 — Quarter Note <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <p>Mainkan open string E pada setiap ketukan. Satu not = satu klik metronome.</p>
            <div className="exercise-notation">
{`|  1   2   3   4  |  1   2   3   4  |
|  E   E   E   E  |  E   E   E   E  |
   ↓   ↓   ↓   ↓     ↓   ↓   ↓   ↓
(Petik setiap klik metronome — jangan tergesa-gesa!)`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan 2 — Eighth Note <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <p>Mainkan 2 not per ketukan (1 & 2 & 3 & 4 &). Ini disebut "eighth note".</p>
            <div className="exercise-notation">
{`|  1 + 2 + 3 + 4 +  |  1 + 2 + 3 + 4 +  |
|  E E E E E E E E  |  E E E E E E E E  |
   ↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑     ↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑
(+ = "and" — antara ketukan, petik lebih ringan)`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan 3 — Mix Quarter & Eighth <span className="bpm-target">70 BPM</span></p>
          <div className="exercise-content">
            <p>Gabungkan quarter note dan eighth note dalam satu birama.</p>
            <div className="exercise-notation">
{`|  1   2   3 + 4 +  |  1   2   3 + 4 +  |
|  E   A   D E G E  |  E   A   D E G E  |
   Q   Q   E E E E     Q   Q   E E E E
(Q=Quarter, E=Eighth. Senar berpindah setiap birama!)`}
            </div>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan 4 — Groove Quarter <span className="bpm-target">80 BPM</span></p>
          <div className="exercise-content">
            <p>Mainkan pola ini: tekan fret 1 pada senar E, lalu open A. Ulangi 4x.</p>
            <div className="exercise-notation">
{`Senar E:  |  F  -  -  -  |  F  -  -  -  |
Senar A:  |  -  A  -  A  |  -  A  -  A  |
           1   2   3   4     1   2   3   4
(F = Fret 1 senar E = not F, A = open senar A)`}
            </div>
          </div>
        </div>
      </div>

      {/* Rangkuman */}
      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 2</p>
        <ul className="summary-list">
          <li>Groove adalah feeling yang membuat orang bergerak — kombinasi timing & feel</li>
          <li>Time signature 4/4 paling umum: 4 ketukan per birama</li>
          <li>Quarter note = 1 ketukan, eighth note = ½ ketukan, sixteenth = ¼ ketukan</li>
          <li>Counting: "1 e + a 2 e + a 3 e + a 4 e + a" untuk sixteenth notes</li>
          <li>Metronome adalah teman terbaik bassist — selalu latihan dengan metronome</li>
          <li>Mulai dari 60 BPM, naik tempo hanya saat sudah akurat dan nyaman</li>
          <li>Rekam dirimu bermain untuk evaluasi objektif</li>
        </ul>
      </div>
    </>
  );
}

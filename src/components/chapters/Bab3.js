export default function Bab3() {
  return (
    <>
      <div className="section">
        <h2 className="section-title">3.1 Alternating Finger (Dua Jari Bergantian)</h2>
        <p>
          Ini adalah teknik paling fundamental dalam bermain bass — menggunakan jari telunjuk dan
          tengah secara bergantian untuk memetik senar. Seperti berjalan kaki: kiri-kanan-kiri-kanan,
          terus menerus dengan ritme yang konsisten.
        </p>
        <div className="callout tip">
          <span className="callout-icon">💡</span>
          <div>
            <p className="callout-title">Mengapa Alternating?</p>
            <p className="callout-body">
              Jika kamu hanya menggunakan satu jari, kamu akan sangat terbatas kecepatannya dan
              cepat lelah. Alternating finger memungkinkan kamu bermain lebih cepat, lebih lama,
              dan dengan suara yang lebih konsisten.
            </p>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan Alternating Finger <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Petik senar E terus-menerus, bergantian telunjuk (i) dan tengah (m):

|  1   2   3   4  |  1   2   3   4  |
   i   m   i   m     i   m   i   m
   E   E   E   E     E   E   E   E

Target: 4 menit tanpa berhenti, suara konsisten sama keras
Tingkatkan ke: 70 → 80 → 90 → 100 BPM`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">3.2 One Finger Per Fret (OFPF)</h2>
        <p>
          <strong>One Finger Per Fret</strong> adalah sistem fingering tangan kiri di mana setiap
          jari bertanggung jawab atas satu fret:
        </p>
        <div className="highlight-box">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, textAlign: 'center' }}>
            {[
              { jari: 'Telunjuk (Index)', fret: 'Fret 1', color: '#FFE135' },
              { jari: 'Tengah (Middle)', fret: 'Fret 2', color: '#2ECC71' },
              { jari: 'Manis (Ring)', fret: 'Fret 3', color: '#3498DB' },
              { jari: 'Kelingking (Pinky)', fret: 'Fret 4', color: '#9B59B6' },
            ].map((j) => (
              <div key={j.jari} style={{ background: 'white', borderRadius: 10, padding: 12, border: `2px solid ${j.color}` }}>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: j.color, fontSize: '1.3rem' }}>{j.fret}</div>
                <div style={{ fontSize: '0.8rem', color: '#555', marginTop: 4 }}>{j.jari}</div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 12, color: '#666', fontSize: '0.9rem' }}>
            Sistem ini bisa digeser ke posisi apapun di neck. Di posisi 5: Telunjuk = fret 5, dst.
          </p>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Chromatic Exercise — Latihan OFPF <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <p>Latihan paling klasik untuk membangun kekuatan dan koordinasi jari:</p>
            <div className="exercise-notation">
{`Senar E:  1 - 2 - 3 - 4 |
Senar A:  1 - 2 - 3 - 4 |
Senar D:  1 - 2 - 3 - 4 |
Senar G:  1 - 2 - 3 - 4 |  (naik)
Senar G:  4 - 3 - 2 - 1 |
Senar D:  4 - 3 - 2 - 1 |
Senar A:  4 - 3 - 2 - 1 |
Senar E:  4 - 3 - 2 - 1 |  (turun)

Angka = nomor fret yang ditekan
Setiap not = satu ketukan (quarter note)
Jari tidak "mencakar" — ujung jari saja yang menekan!`}
            </div>
            <ul style={{ marginTop: 12 }}>
              <li>Mulai di fret 1–4, naik ke G lalu balik turun</li>
              <li>Geser ke posisi 2–5, lalu 3–6, terus naik</li>
              <li>Jangan angkat jari yang sudah menekan sampai pindah ke senar berikutnya</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">3.3 String Crossing (Perpindahan Senar)</h2>
        <p>
          String crossing adalah kemampuan berpindah dari satu senar ke senar lain dengan mulus,
          tanpa suara mati (dead note yang tidak disengaja) dan tanpa delay.
        </p>

        <div className="callout warning">
          <span className="callout-icon">⚠️</span>
          <div>
            <p className="callout-title">Kesalahan Umum</p>
            <p className="callout-body">
              Saat berpindah senar, banyak pemula menghentikan gerakan tangan kanan lalu memulai
              lagi. Ini menyebabkan "hiccup" dalam groove. Tangan kanan harus terus bergerak — yang
              berubah hanya senar mana yang dipetik.
            </p>
          </div>
        </div>

        <div className="exercise-box">
          <p className="exercise-title">Latihan String Crossing <span className="bpm-target">60 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Latihan 1 — Dua senar bergantian (2-bar):
|  E   A   E   A  |  E   A   E   A  |
   1   1   1   1     1   1   1   1
(Fret 1 pada setiap senar)

Latihan 2 — Tiga senar (3-bar):
|  E   A   D   E  |  A   D   E   A  |
   open    open      open    open
(Open string semua, fokus pada perpindahan mulus)

Latihan 3 — Empat senar (4-bar):
|  E   A   D   G  |  G   D   A   E  |
   open open open    open open open`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">3.4 Muting (Meredam Suara)</h2>

        <div className="subsection">
          <h3 className="subsection-title">Right Hand Muting (Palm Mute)</h3>
          <p>
            Letakkan bagian bawah telapak tangan kanan (dekat pergelangan) pada senar tepat di
            depan bridge. Tekanan ringan menghasilkan suara yang lebih pendek dan "berdengung"
            (muted). Tekanan lebih kuat = suara lebih mati.
          </p>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Left Hand Muting</h3>
          <p>
            Setelah memainkan senar, longgarkan (jangan angkat!) jari kiri sedikit untuk mematikan
            nada. Teknik ini penting untuk menciptakan "staccato" dan menjaga kebersihan suara —
            senar yang tidak dimainkan tidak boleh berbunyi.
          </p>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Floating Thumb Technique</h3>
          <p>
            Ibu jari tangan kanan "mengambang" dan berpindah ke senar yang tepat di atas senar yang
            sedang dimainkan. Ini secara otomatis meredam senar yang lebih tebal agar tidak berbunyi.
          </p>
        </div>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — "Clean Sound" Test</p>
            <p className="callout-body">
              Tes kebersihan suaramu: mainkan bassline sambil merekam audio. Dengarkan hasilnya
              dengan volume tinggi. Jika ada "buzz" atau senar lain yang tidak sengaja berbunyi,
              fokuskan latihan pada muting. Suara bersih adalah tanda bassist yang disiplin!
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">3.5 Target Pembelajaran</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Aspek</th><th>Pemula (Bulan 1)</th><th>Pemula (Bulan 2)</th><th>Menengah (Bulan 3+)</th></tr>
            </thead>
            <tbody>
              {[
                ['Akurasi', 'Chromatic exercise bersih di 60 BPM', 'Chromatic bersih di 80 BPM', 'Chromatic bersih di 100+ BPM'],
                ['Kecepatan', 'Quarter note di 60 BPM', 'Eighth note di 70 BPM', 'Sixteenth di 80 BPM'],
                ['Kebersihan', 'Senar yang dimainkan tidak buzz', 'Tidak ada senar lain berbunyi', 'Muting otomatis, tidak perlu dipikir'],
                ['Konsistensi Volume', 'Upaya sadar agar sama', 'Lebih konsisten', 'Natural dan otomatis'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  {row.slice(1).map((c, i) => <td key={i}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 3</p>
        <ul className="summary-list">
          <li>Alternating finger (i-m) adalah dasar permainan bass yang efisien</li>
          <li>One Finger Per Fret: telunjuk=1, tengah=2, manis=3, kelingking=4</li>
          <li>Chromatic exercise adalah latihan wajib untuk membangun kekuatan jari</li>
          <li>String crossing harus mulus — tangan kanan tidak boleh berhenti</li>
          <li>Muting penting untuk kebersihan suara: palm mute (kanan) & left hand mute (kiri)</li>
          <li>Floating thumb otomatis meredam senar yang tidak dimainkan</li>
          <li>Rekam dan dengarkan permainanmu untuk evaluasi kualitas suara</li>
        </ul>
      </div>
    </>
  );
}

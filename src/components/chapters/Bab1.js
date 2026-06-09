import FretboardDiagram from '@/components/FretboardDiagram';

export default function Bab1() {
  return (
    <>
      {/* 1.1 Sejarah */}
      <div className="section">
        <h2 className="section-title">1.1 Sejarah Singkat Bass Guitar</h2>
        <p>
          Bass guitar lahir pada tahun <strong>1950</strong> ketika Leo Fender memperkenalkan{' '}
          <strong>Fender Precision Bass (P-Bass)</strong> — bass listrik pertama di dunia yang bisa
          dimainkan sambil berdiri. Sebelumnya, para pemain menggunakan double bass (kontrabass)
          yang besar dan berat, sulit dibawa ke panggung.
        </p>
        <div className="info-cards">
          {[
            { icon: '📅', title: '1951', body: 'Leo Fender menciptakan Fender Precision Bass pertama. Dunia musik berubah selamanya.' },
            { icon: '🎸', title: '1960', body: 'Fender Jazz Bass lahir. Bass dengan karakter suara lebih bright dan body yang lebih ramping.' },
            { icon: '🎵', title: '1970s', body: 'Era funk dan disco mendorong bass ke permukaan. Slap bass jadi teknik populer.' },
            { icon: '🌟', title: 'Kini', body: 'Bass hadir dalam 4, 5, hingga 6 string. Digunakan di semua genre dari jazz hingga metal.' },
          ].map((c) => (
            <div key={c.title} className="info-card">
              <div className="info-card-icon">{c.icon}</div>
              <p className="info-card-title">{c.title}</p>
              <p className="info-card-body">{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 1.2 Fungsi Bass */}
      <div className="section">
        <h2 className="section-title">1.2 Fungsi Bass dalam Band</h2>
        <p>
          Sering disebut sebagai <em>"lem musik"</em>, bass memiliki fungsi yang sangat vital:
        </p>
        <ul>
          <li><strong>Memperkuat Harmoni</strong> — Memainkan root note dari setiap chord sehingga musik terdengar lengkap dan penuh.</li>
          <li><strong>Mengikat Ritme</strong> — Bekerja sama dengan kick drum untuk menciptakan pocket groove yang solid.</li>
          <li><strong>Mengisi Frekuensi Rendah</strong> — Memberi "badan" pada mix musik yang terdengar di speaker.</li>
          <li><strong>Jembatan Melodi-Ritme</strong> — Menghubungkan dunia harmoni (gitar/keyboard) dengan dunia ritme (drum).</li>
        </ul>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Fakta Menarik</p>
            <p className="callout-body">
              Coba dengarkan lagu favorit kamu, lalu bayangkan jika bassnya dihilangkan. Musik akan
              terasa "ringan", "kosong", dan kurang bertenaga. Itulah bukti betapa pentingnya bass!
            </p>
          </div>
        </div>
      </div>

      {/* 1.3 Jenis Bass */}
      <div className="section">
        <h2 className="section-title">1.3 Jenis-Jenis Bass Guitar</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Jenis</th>
                <th>String</th>
                <th>Range Nada</th>
                <th>Cocok Untuk</th>
                <th>Contoh</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['4-String Bass', '4', 'E1 – G3', 'Pemula, semua genre', 'Fender P-Bass, Jazz Bass'],
                ['5-String Bass', '5', 'B0 – G3', 'Genre modern, metal, gospel', 'Ibanez SR505, Yamaha BB435'],
                ['6-String Bass', '6', 'B0 – C4', 'Jazz, fusion, solo bass', 'Warwick Thumb 6, Ibanez BTB'],
                ['Fretless Bass', '4/5/6', 'Sama', 'Jazz, world music, ekspresif', 'Fender Jaco Pastorius'],
                ['Short Scale Bass', '4', 'E1 – G3', 'Anak-anak, pemula bertangan kecil', 'Squier Bronco, Hofner'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{i === 0 ? <strong>{cell}</strong> : cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <span className="callout-icon">✅</span>
          <div>
            <p className="callout-title">Rekomendasi untuk Pemula</p>
            <p className="callout-body">
              Mulailah dengan <strong>Bass 4-String</strong>. Lebih mudah dipelajari, tersedia di
              semua kisaran harga, dan sudah cukup untuk 95% genre musik. Setelah mahir, kamu bisa
              beralih ke 5 atau 6 string.
            </p>
          </div>
        </div>
      </div>

      {/* 1.4 Bagian-bagian Bass */}
      <div className="section">
        <h2 className="section-title">1.4 Bagian-Bagian Bass Guitar</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Bagian</th><th>Fungsi</th><th>Tips Perawatan</th></tr>
            </thead>
            <tbody>
              {[
                ['Headstock', 'Tempat tuning peg (machine head) berada', 'Simpan di tempat tidak lembab'],
                ['Tuning Peg / Machine Head', 'Mengencangkan/melonggarkan senar untuk tuning', 'Putar perlahan, jangan paksa'],
                ['Nut', 'Menahan senar di bagian atas neck', 'Bersihkan kotoran rutin'],
                ['Neck / Leher', 'Tempat fretboard — di sinilah jari kiri bekerja', 'Sesuaikan truss rod jika neck bengkok'],
                ['Fret', 'Strip logam pembatas nada pada fretboard', 'Poles dengan fret polish'],
                ['Fretboard / Fingerboard', 'Permukaan kayu tempat jari menekan senar', 'Olesi dengan lemon oil tiap 3 bulan'],
                ['Body', 'Resonansi suara dan tempat komponen elektronik', 'Lap dengan kain microfiber'],
                ['Pickup', 'Menangkap getaran senar dan mengubahnya jadi sinyal listrik', 'Jangan kena air/keringat berlebih'],
                ['Bridge', 'Tempat senar bersandar di body, mengatur action & intonasi', 'Setting action sesuai kenyamanan bermain'],
                ['Volume & Tone Knob', 'Mengatur volume dan karakter suara (treble/bass)', 'Putar-putar rutin agar tidak berbunyi "kresek"'],
                ['Output Jack', 'Colokan untuk kabel ke amplifier', 'Cek secara rutin, jika ada suara putus-putus segera servis'],
                ['Strap Button', 'Tempat mengaitkan strap (tali gitar)', 'Gunakan strap lock untuk keamanan'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td>{row[1]}</td>
                  <td><span className="text-muted" style={{fontSize:'0.85rem'}}>{row[2]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 1.5 Cara Memegang Bass */}
      <div className="section">
        <h2 className="section-title">1.5 Cara Memegang Bass yang Benar</h2>

        <div className="subsection">
          <h3 className="subsection-title">Posisi Berdiri</h3>
          <ul>
            <li>Pasang <strong>strap</strong> dan sesuaikan panjangnya sehingga bass berada di antara perut dan dada.</li>
            <li>Body bass menempel ringan di badan — jangan terlalu jauh (bahu pegal) atau terlalu dekat (susah main).</li>
            <li>Kepala (headstock) bass sedikit terangkat — minimal sejajar atau lebih tinggi dari body. Jangan biarkan headstock menunduk.</li>
            <li>Berdiri tegak, bahu rileks, kaki sedikit terbuka selebar bahu.</li>
          </ul>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Posisi Duduk</h3>
          <ul>
            <li>Duduk tegak di kursi tanpa sandaran tangan.</li>
            <li>Bass dipangku dengan bagian tubuh yang melengkung di atas paha kanan.</li>
            <li>Headstock mengarah ke kiri, sedikit terangkat.</li>
            <li>Punggung tidak bungkuk — bayangkan ada benang yang menarik kepalamu ke atas.</li>
          </ul>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Posisi Tangan Kanan (Plucking Hand)</h3>
          <ul>
            <li>Ibu jari (thumb) bertumpu di pickup atau senar yang satu tingkat di atas senar yang sedang dimainkan.</li>
            <li>Jari telunjuk dan tengah bergantian memetik senar (alternating finger).</li>
            <li>Pergelangan tangan lurus — tidak ditekuk ke atas maupun ke bawah.</li>
            <li>Gerakan jari berasal dari sendi pertama (knuckle pertama) — seperti menggaruk ke dalam.</li>
          </ul>
        </div>

        <div className="subsection">
          <h3 className="subsection-title">Posisi Tangan Kiri (Fretting Hand)</h3>
          <ul>
            <li>Ibu jari berada di belakang neck, sejajar dengan jari tengah (middle finger).</li>
            <li>Jangan "mencengkeram" neck seperti memegang botol — ini menyebabkan kram.</li>
            <li>Jari-jari melengkung seperti sedang memegang bola kecil.</li>
            <li>Ujung jari (bukan bagian daging) yang menekan senar, tepat di belakang fret.</li>
            <li>Pergelangan tangan sedikit maju ke depan, jangan terlalu ke bawah.</li>
          </ul>
        </div>

        <div className="callout warning">
          <span className="callout-icon">⚠️</span>
          <div>
            <p className="callout-title">Hindari Kesalahan Ini!</p>
            <p className="callout-body">
              <strong>Jangan menekan senar terlalu keras.</strong> Tekanan yang diperlukan hanya
              cukup untuk membuat nada terdengar bersih. Menekan terlalu keras menyebabkan kelelahan
              tangan dan bisa menggeser intonasi. Mulailah perlahan dan tingkatkan efisiensi tekanan.
            </p>
          </div>
        </div>
      </div>

      {/* 1.6 Cara Tuning */}
      <div className="section">
        <h2 className="section-title">1.6 Cara Tuning Bass</h2>
        <p>
          Bass 4-string standard tuning (dari senar paling tebal ke paling tipis):
        </p>
        <div className="highlight-box">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, textAlign: 'center' }}>
            {[
              { string: '4 (paling tebal)', note: 'E', freq: '41.2 Hz', color: '#F39C12' },
              { string: '3', note: 'A', freq: '55.0 Hz', color: '#2ECC71' },
              { string: '2', note: 'D', freq: '73.4 Hz', color: '#3498DB' },
              { string: '1 (paling tipis)', note: 'G', freq: '98.0 Hz', color: '#9B59B6' },
            ].map((s) => (
              <div key={s.note} style={{ background: 'white', borderRadius: 12, padding: 16, border: `2px solid ${s.color}` }}>
                <div style={{ fontSize: '2.5rem', fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: s.color }}>{s.note}</div>
                <div style={{ fontSize: '0.8rem', color: '#888', marginTop: 4 }}>Senar {s.string}</div>
                <div style={{ fontSize: '0.75rem', color: '#AAA', fontFamily: 'Space Mono, monospace' }}>{s.freq}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="subsection" style={{ marginTop: 24 }}>
          <h3 className="subsection-title">Metode Tuning</h3>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Metode</th><th>Cara</th><th>Akurasi</th><th>Cocok Untuk</th></tr></thead>
              <tbody>
                {[
                  ['Chromatic Tuner (clip-on)', 'Jepit di headstock, petik senar, lihat layar', '⭐⭐⭐⭐⭐', 'Semua level — paling direkomendasikan'],
                  ['Tuner App (HP)', 'Download GuitarTuna / Chromatic Tuner', '⭐⭐⭐⭐', 'Praktis, gratis'],
                  ['Tuning Fork', 'Pukul garpu, samakan dengan A=440Hz', '⭐⭐⭐', 'Latih telinga'],
                  ['Relative Tuning', 'Samakan senar 2–4 dengan senar referensi', '⭐⭐⭐', 'Saat tuner tidak ada'],
                ].map((row) => (
                  <tr key={row[0]}><td><strong>{row[0]}</strong></td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — Cara Tuning yang Benar</p>
            <p className="callout-body">
              Selalu tune dari bawah (nada lebih rendah dari target) ke atas (nada target). Ini
              disebut "tuning up" dan membuat tuning lebih stabil karena tidak ada slack di string.
              Jika terlalu tinggi, turunkan dulu di bawah target, lalu naik lagi ke nada yang tepat.
            </p>
          </div>
        </div>
      </div>

      {/* Latihan */}
      <div className="section">
        <h2 className="section-title">Latihan Harian 10 Menit — Bab 1</h2>
        <div className="exercise-box">
          <p className="exercise-title">🎯 Rutinitas 10 Menit Pertama</p>
          <div className="exercise-content">
            <ul>
              <li>⏱ <strong>Menit 1–2</strong> — Tuning: Tune semua 4 senar dengan chromatic tuner</li>
              <li>⏱ <strong>Menit 3–4</strong> — Posisi: Kenakan strap, cek posisi bass di badan, posisi tangan kanan & kiri</li>
              <li>⏱ <strong>Menit 5–7</strong> — Petik senar: Petik setiap senar bergantian (E-A-D-G) dengan jari telunjuk & tengah secara bergantian</li>
              <li>⏱ <strong>Menit 8–9</strong> — Open string: Dengarkan karakter tiap senar — E (gelap/tebal), A, D, G (terang/tipis)</li>
              <li>⏱ <strong>Menit 10</strong> — Evaluasi: Apakah suara bersih? Apakah posisi nyaman?</li>
            </ul>
            <div className="exercise-notation">
{`OPEN STRING EXERCISE (tanpa menekan fret):
Senar:  E   A   D   G   G   D   A   E
        ↓   ↓   ↓   ↓   ↑   ↑   ↑   ↑
Jari:   T   I   T   I   T   I   T   I
(T = Telunjuk, I = Tengah/Index)`}
            </div>
          </div>
        </div>

        <div className="callout tip">
          <span className="callout-icon">💡</span>
          <div>
            <p className="callout-title">Target Minggu Pertama</p>
            <p className="callout-body">
              Lakukan latihan 10 menit ini setiap hari selama 7 hari berturut-turut. Fokus pada
              posisi yang benar dan suara yang bersih, bukan kecepatan. Konsistensi adalah kunci!
            </p>
          </div>
        </div>
      </div>

      {/* Rangkuman */}
      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 1</p>
        <ul className="summary-list">
          <li>Bass guitar lahir tahun 1951 dan menjadi tulang punggung musik modern</li>
          <li>Fungsi utama bass: fondasi harmonik, penghubung ritme, dan pengisi frekuensi rendah</li>
          <li>Pemula disarankan mulai dengan bass 4-string</li>
          <li>Kenali semua bagian bass dan fungsinya untuk perawatan yang tepat</li>
          <li>Posisi yang benar sejak awal = perkembangan yang lebih cepat dan bebas cedera</li>
          <li>Standard tuning bass: E-A-D-G (tebal ke tipis)</li>
          <li>Gunakan chromatic tuner untuk hasil tuning paling akurat</li>
          <li>Latihan 10 menit setiap hari lebih efektif dari 2 jam seminggu sekali</li>
        </ul>
      </div>
    </>
  );
}

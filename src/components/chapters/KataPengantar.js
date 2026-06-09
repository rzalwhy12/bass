export default function KataPengantar() {
  return (
    <>
      {/* Sambutan */}
      <div className="section">
        <h2 className="section-title">Salam dari Tulungagung Music School 🍊</h2>
        <p>
          Halo, Sobat Bass! Selamat datang di buku yang kamu pegang sekarang —{' '}
          <strong>"Panduan Lengkap Belajar Bass Dasar hingga Menengah"</strong>. Buku ini lahir dari
          satu keyakinan sederhana: <em>siapapun bisa bermain bass, asal punya panduan yang tepat dan
          semangat yang tidak padam.</em>
        </p>
        <p>
          Bass guitar adalah instrumen yang sering disepelekan, padahal ia adalah tulang punggung
          dari hampir semua musik yang kamu dengar setiap hari. Saat kamu mendengar lagu favoritmu
          dan merasakannya "nendang di dada" — itu adalah bass yang bekerja! Bass adalah jembatan
          antara melodi dan ritme, antara gitar dan drum, antara penyanyi dan pendengar.
        </p>
      </div>

      {/* Tujuan Buku */}
      <div className="section">
        <h2 className="section-title">Tujuan Buku Ini</h2>
        <div className="info-cards">
          {[
            { icon: '🎯', title: 'Fondasi Kuat', body: 'Membangun pemahaman dasar yang benar — postur, teknik, ritme, dan teori musik yang aplikatif.' },
            { icon: '🚀', title: 'Progres Bertahap', body: 'Materi disusun dari yang paling mudah hingga menengah, dengan evaluasi di setiap level.' },
            { icon: '🎸', title: 'Langsung Bisa Main', body: 'Setiap bab dilengkapi latihan praktis yang bisa langsung dimainkan, bukan sekadar teori.' },
            { icon: '🧠', title: 'Mandiri & Fleksibel', body: 'Cocok untuk belajar sendiri (self-learning) maupun di bawah bimbingan instruktur.' },
          ].map((c) => (
            <div key={c.title} className="info-card">
              <div className="info-card-icon">{c.icon}</div>
              <p className="info-card-title">{c.title}</p>
              <p className="info-card-body">{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Peran Bass */}
      <div className="section">
        <h2 className="section-title">Mengapa Bass Itu Penting?</h2>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Fun Fact!</p>
            <p className="callout-body">
              Penelitian dari McMaster University menemukan bahwa otak manusia lebih mudah mengikuti
              frekuensi rendah (bass) dibandingkan frekuensi tinggi. Artinya, bassline yang kuat
              secara harfiah membuat orang bergerak!
            </p>
          </div>
        </div>
        <p>
          Dalam sebuah band, bass memiliki tiga peran utama yang tidak bisa digantikan:
        </p>
        <ul>
          <li>
            <strong>Fondasi Harmonik</strong> — Bass memperkuat harmoni dengan memainkan root note
            dari setiap chord, sehingga musik terdengar "penuh" dan "solid".
          </li>
          <li>
            <strong>Penghubung Ritme</strong> — Bass bermain bersama drum untuk menciptakan groove
            yang menggerakkan pendengar. Inilah yang membuat orang tidak bisa diam ketika mendengar
            musik yang bagus.
          </li>
          <li>
            <strong>Tekstur Emosi</strong> — Pilihan nada dan gaya bermain bass menentukan "rasa"
            dari sebuah lagu. Bass yang tepat bisa membuat lagu terasa sedih, bahagia, tegang, atau
            euforia.
          </li>
        </ul>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur</p>
            <p className="callout-body">
              Jika kamu pernah mendengar lagu lalu merasa sesuatu "hilang" — coba perhatikan bassnya.
              Cobalah dengarkan lagu favoritmu dengan headphone dan fokuskan perhatian hanya pada
              nada-nada rendah. Kamu akan terkejut betapa kayanya peran bass dalam musik!
            </p>
          </div>
        </div>
      </div>

      {/* Cara Menggunakan Buku */}
      <div className="section">
        <h2 className="section-title">Cara Menggunakan Buku Ini</h2>

        <div className="subsection">
          <h3 className="subsection-title">Urutan Belajar yang Disarankan</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Fase</th>
                  <th>Bab</th>
                  <th>Durasi</th>
                  <th>Target</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Fase 1: Pengenalan', 'Bab 1–2', '2 minggu', 'Mengenal bass & ritme dasar'],
                  ['Fase 2: Teknik Dasar', 'Bab 3–4', '3 minggu', 'Tangan terlatih, scale dasar'],
                  ['Fase 3: Musik Dasar', 'Bab 5–6', '3 minggu', 'Progresi chord & groove dasar'],
                  ['Evaluasi Dasar', '—', '1 minggu', 'Cek kemampuan sebelum lanjut'],
                  ['Fase 4: Teknik Menengah', 'Bab 7–9', '4 minggu', 'Teknik ekspresif & walking bass'],
                  ['Fase 5: Genre & Slap', 'Bab 10–11', '3 minggu', 'Mahir berbagai genre'],
                  ['Fase 6: Improvisasi', 'Bab 12', '2 minggu', 'Ear training & improv'],
                  ['Evaluasi Menengah', '—', '1 minggu', 'Siap level lanjut!'],
                ].map(([fase, bab, dur, target]) => (
                  <tr key={fase}>
                    <td><strong>{fase}</strong></td>
                    <td><span className="badge badge-black">{bab}</span></td>
                    <td>{dur}</td>
                    <td>{target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="callout note">
          <span className="callout-icon">📌</span>
          <div>
            <p className="callout-title">Panduan Ikon</p>
            <p className="callout-body">
              Sepanjang buku ini kamu akan menemukan beberapa ikon khusus:
              <br />
              🍊 <strong>Tulungagung Music School Tip</strong> — Tips seru dan menarik<br />
              👨‍🏫 <strong>Tips Instruktur</strong> — Saran dari pengalaman mengajar<br />
              ⚠️ <strong>Perhatian</strong> — Kesalahan umum yang harus dihindari<br />
              🎸 <strong>Latihan</strong> — Latihan praktis yang harus dicoba<br />
              📝 <strong>Rangkuman</strong> — Poin-poin penting di akhir bab
            </p>
          </div>
        </div>
      </div>

      {/* Pesan */}
      <div className="summary-box">
        <p className="summary-title">Pesan untuk Kamu 💛</p>
        <p style={{ color: '#CCC', lineHeight: 1.8, marginBottom: 0 }}>
          Belajar bass bukan tentang seberapa cepat kamu bisa memainkan not-not yang rumit. Ini
          tentang perjalanan — tentang merasakan groove di dalam tubuhmu, tentang koneksi yang kamu
          bangun dengan musik dan sesama musisi. Bersabarlah dengan dirimu sendiri, nikmati setiap
          langkah, dan ingat: setiap bassist hebat pernah menjadi pemula sepertimu.
        </p>
        <br />
        <p style={{ color: '#FFE135', fontFamily: 'Outfit, sans-serif', fontWeight: 700 }}>
          Selamat belajar, dan selamat menjadi bassist! 🎸🍊
        </p>
      </div>
    </>
  );
}

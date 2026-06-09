export default function Bab12() {
  const weeklyPlan = [
    { week: 'Minggu 1', focus: 'Mengenali Root Note', exercises: ['Putar lagu → tebak kunci (key)', 'Dengar bassline → mainkan root note saja', 'Latihan: 5 lagu pop/rock sederhana'] },
    { week: 'Minggu 2', focus: 'Mendengar Progresi Chord', exercises: ['Dengar chord change dalam lagu', 'Tebak kapan chord berubah', 'Latihan: progresi I-IV-V, I-V-vi-IV by ear'] },
    { week: 'Minggu 3', focus: 'Copy Bassline', exercises: ['Pilih 1 lagu, dengar berulang', 'Cari nada per nada di bass', 'Catat dalam tab, mainkan kembali'] },
    { week: 'Minggu 4', focus: 'Improvisasi Bebas', exercises: ['Backing track Am (Spotify/YouTube)', 'Improvisasi dengan Am pentatonic', 'Rekam, evaluasi, ulangi dengan lick baru'] },
  ];

  return (
    <>
      <div className="section">
        <h2 className="section-title">12.1 Mengapa Ear Training Penting?</h2>
        <p>
          <strong>Ear training</strong> (melatih telinga) adalah proses belajar mengenali nada,
          interval, chord, dan progresi hanya dengan mendengarkan — tanpa melihat not atau tab.
          Ini adalah skill yang membedakan bassist amatir dari bassist profesional.
        </p>
        <div className="info-cards">
          {[
            { icon: '🎧', title: 'Bisa Langsung Main', body: 'Bassist dengan telinga terlatih bisa langsung memainkan lagu yang baru didengar tanpa tab atau sheet music.' },
            { icon: '🎸', title: 'Improvisasi Bebas', body: 'Ear training memungkinkan kamu merespons pemain lain secara muskal dan improvisasi dengan percaya diri.' },
            { icon: '📝', title: 'Menulis Bassline', body: 'Kamu bisa "mendengar" bassline dalam kepalamu lalu memindahkannya ke bass — ini adalah proses komposisi!' },
            { icon: '🏆', title: 'Profesional', body: 'Hampir semua bassist kelas dunia memiliki ear yang sangat terlatih. Ini adalah investasi terbaik dalam karier musikmu.' },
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
        <h2 className="section-title">12.2 Mengenali Root Note</h2>
        <p>
          Langkah pertama ear training untuk bassist adalah belajar <strong>mengenali root note</strong>
          dari sebuah chord atau lagu.
        </p>
        <div className="subsection">
          <h3 className="subsection-title">Latihan Mendengar Root Note</h3>
          <ol>
            <li>Pilih lagu yang kamu kenal (pop atau rock sederhana)</li>
            <li>Nyanyikan nada rendah yang kamu dengar — ini kemungkinan root note</li>
            <li>Cari nada tersebut di bass dengan memetik senar sambil mendengarkan lagu</li>
            <li>Mainkan dengan lagu — apakah cocok? Jika ya, itu root note-nya!</li>
            <li>Catat setiap root note yang berhasil kamu temukan</li>
          </ol>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Root Note Hunting — 5 Hari Berturut-turut</p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Hari 1: Cari root note lagu favorit #1 (max 3 chord)
Hari 2: Cari root note lagu favorit #2 (max 3 chord)
Hari 3: Ulangi lagu #1 & #2 dari ingatan (tanpa lagu)
Hari 4: Cari root note lagu baru yang lebih kompleks
Hari 5: Review semua — mainkan root progression dari 4 lagu tadi

Catat kemajuan: berapa menit butuh untuk menemukan root note?
Target: <5 menit per lagu di akhir minggu`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">12.3 Mendengar Progresi Chord</h2>
        <p>
          Setelah bisa mengenali root note, langkah berikutnya adalah <strong>mendengar kapan
          chord berganti</strong> dan ke chord apa ia berpindah.
        </p>
        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — Metode "Singing Bass"</p>
            <p className="callout-body">
              Sebelum memetik bass, coba <strong>nyanyikan</strong> bassline yang kamu dengar
              terlebih dahulu. Jika kamu bisa menyanyikannya, kamu bisa memainkanya. Vokalisasi
              membantu otak memproses musik secara lebih dalam dan membuat memorisasi lebih mudah.
            </p>
          </div>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Chord Progression Ear Training</p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Latihan 1 — Dengar I-IV-V:
Minta teman mainkan C, F, G secara acak. Tebak mana yang I, IV, atau V.
(I = paling "stabil", V = paling "tegang/mengambang")

Latihan 2 — Dengar mayor vs minor:
Dengar satu chord dan tebak: mayor (cerah) atau minor (sedih)?

Latihan 3 — Dengar progresi 4-chord:
Dengar lagu, hitung berapa bar per chord, tebak polanya.
Kemudian mainkan hanya root note mengikuti progresi tersebut.`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">12.4 Menyalin Bassline dari Lagu</h2>
        <p>
          <strong>Transcribing</strong> (menyalin bassline dari lagu) adalah salah satu latihan
          terbaik untuk mengembangkan telinga dan memahami gaya bermain bassist lain.
        </p>
        <div className="subsection">
          <h3 className="subsection-title">Metode Transcribing Efektif</h3>
          <ol>
            <li><strong>Pilih lagu yang tepat</strong> — Mulai dengan lagu yang bassline-nya jelas terdengar</li>
            <li><strong>Dengarkan keseluruhan</strong> — Pahami struktur lagu (verse, chorus, bridge)</li>
            <li><strong>Isolasi bassline</strong> — Gunakan headphone, fokuskan telinga pada frekuensi rendah</li>
            <li><strong>Segmen per segmen</strong> — Dengarkan 2 bar, coba mainkan, ulangi sampai benar</li>
            <li><strong>Verifikasi</strong> — Mainkan bersama lagu. Apakah cocok?</li>
            <li><strong>Catat dalam tab</strong> — Dokumentasikan apa yang kamu temukan</li>
          </ol>
        </div>
        <div className="callout tip">
          <span className="callout-icon">🎧</span>
          <div>
            <p className="callout-title">Tools untuk Transcribing</p>
            <p className="callout-body">
              📱 <strong>Amazing Slow Downer</strong> — Perlambat lagu tanpa mengubah pitch<br />
              💻 <strong>Transcribe!</strong> — Software profesional untuk analisis audio<br />
              🎵 <strong>YouTube</strong> — Gunakan fitur playback speed 0.5x atau 0.75x<br />
              🎶 <strong>Spotify</strong> — Cari "bass boosted" version untuk bassline lebih jelas
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">12.5 Improvisasi Sederhana</h2>
        <p>
          <strong>Improvisasi</strong> adalah seni menciptakan musik secara spontan, saat itu juga.
          Ini adalah puncak dari semua yang sudah kamu pelajari — teori, teknik, dan telinga
          digabung dalam ekspresi real-time.
        </p>
        <div className="exercise-box">
          <p className="exercise-title">Improvisasi Pertamamu — Am Backing Track <span className="bpm-target">75 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Setup:
- Cari "Am backing track 75 BPM" di YouTube
- Gunakan A Minor Pentatonic: A - C - D - E - G
- Frets: 0, 3, 5 (senar A) | 2, 5 (senar D) | 2 (senar G)

Langkah improvasisasi:
1. 2 bar pertama: mainkan root A terus — rasakan groove
2. Tambahkan C (fret 3 senar A) — sesuka hati kapan masuknya
3. Coba: A - C - D - C - A (nada scale naik-turun)
4. Tambahkan slide: A /C - D /E - G \E
5. Biarkan ada ruang (rest) — jangan isi semua ketukan!
6. Kembali ke A sebagai resolusi

Ingat: tidak ada salah saat improvisasi, selama kamu menikmatinya!`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">12.6 Jadwal Latihan Mingguan</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Minggu</th><th>Fokus</th><th>Latihan Harian</th></tr></thead>
            <tbody>
              {weeklyPlan.map((w) => (
                <tr key={w.week}>
                  <td><strong style={{ color: '#FFE135' }}>{w.week}</strong></td>
                  <td><strong>{w.focus}</strong></td>
                  <td>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                      {w.exercises.map((e) => <li key={e} style={{ fontSize: '0.85rem' }}>{e}</li>)}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 12</p>
        <ul className="summary-list">
          <li>Ear training = skill terpenting yang memisahkan pemain amatir dari profesional</li>
          <li>Mulai dengan mengenali root note, lalu progresi chord, lalu bassline lengkap</li>
          <li>Nyanyikan bassline sebelum memainkannya — "singing bass" sangat efektif</li>
          <li>Transcribing (menyalin bassline dari lagu) adalah latihan ear training terbaik</li>
          <li>Improvisasi = gunakan skala (pentatonic) di atas backing track yang sudah kamu kenali</li>
          <li>Less is more dalam improvisasi — biarkan ada ruang untuk napas</li>
          <li>Latihan ear training 15 menit setiap hari lebih efektif dari 2 jam seminggu sekali</li>
        </ul>
      </div>
    </>
  );
}

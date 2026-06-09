export default function Penutup() {
  const mistakes = [
    { mistake: 'Latihan tanpa metronome', fix: 'Selalu gunakan metronome — bahkan untuk latihan scale sekalipun' },
    { mistake: 'Langsung ke tempo cepat', fix: 'Mulai lambat, naikkan BPM hanya setelah akurat di tempo saat ini' },
    { mistake: 'Hanya bermain nada yang bisa', fix: 'Keluarlah dari zona nyaman — coba teknik dan scale baru setiap minggu' },
    { mistake: 'Tidak pernah rekam diri sendiri', fix: 'Rekam setidaknya seminggu sekali untuk evaluasi objektif' },
    { mistake: 'Terlalu banyak nada (busyness)', fix: 'Less is more — kuasai seni diam dan membiarkan musik bernapas' },
    { mistake: 'Tidak mendengarkan musik', fix: 'Dengarkan 1 jam musik per hari, fokuskan pada bassline' },
    { mistake: 'Posisi yang salah', fix: 'Periksa posisi tangan kanan dan kiri secara rutin — cegah cedera' },
    { mistake: 'Tidak sabar dengan progress', fix: 'Konsistensi mengalahkan intensitas — 30 menit per hari > 3 jam seminggu sekali' },
    { mistake: 'Hanya main sendiri', fix: 'Cari jam session, bergabung dengan band, atau mainkan bersama backing track' },
    { mistake: 'Menyepelekan teori musik', fix: 'Teori adalah peta — kamu bisa jalan tanpa peta, tapi lebih cepat dengan peta' },
  ];

  const roadmap = [
    { level: 'Advanced Techniques', items: ['Chords di bass (double stops)', 'Tapping technique', 'Chord melody bass', 'Two-hand technique'], icon: '⚡' },
    { level: 'Advanced Theory', items: ['Chord substitution', 'Tritone substitution', 'Reharmonization', 'Modal interchange'], icon: '🧠' },
    { level: 'Reading Music', items: ['Membaca notasi standar', 'Sight reading', 'Lead sheet & chart', 'Nashville number system'], icon: '📖' },
    { level: 'Recording & Production', items: ['Teknik rekaman bass', 'DI vs Amp recording', 'Tone shaping EQ/compression', 'Home studio setup'], icon: '🎙️' },
    { level: 'Live Performance', items: ['Stage presence', 'IEM (In-Ear Monitor)', 'Komunikasi dengan band', 'Setlist management'], icon: '🎤' },
    { level: 'Genre Mastery', items: ['Jazz bebop', 'Latin bass (Bossa Nova, Salsa)', 'Gospel bass', 'Metal bass'], icon: '🌍' },
  ];

  return (
    <>
      <div className="section">
        <h2 className="section-title">Selamat, Bassist! 🎸</h2>
        <p>
          Kamu telah menyelesaikan seluruh perjalanan dari nol hingga level menengah dalam panduan
          ini. Ini bukan hal yang mudah, dan kamu patut berbangga dengan dirimu sendiri. Setiap
          bassline yang kamu mainkan, setiap latihan yang kamu jalani, setiap tantangan yang kamu
          hadapi — semua itu telah membentukmu menjadi bassist yang solid.
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Ingat Ini Selalu</p>
            <p className="callout-body">
              <em>"The bass is what separates the men from the boys, the women from the girls,
              and the musicians from the wannabes."</em> — Anonymous<br /><br />
              Kamu sudah melewati fase "wannabe". Sekarang kamu adalah bassist!
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Roadmap Menuju Level Lanjut</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {roadmap.map((r) => (
            <div key={r.level} style={{
              background: 'linear-gradient(135deg, #0D0D0D, #1A1A1A)',
              border: '1px solid rgba(255,225,53,0.15)',
              borderRadius: 16,
              padding: 20,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: '1.8rem' }}>{r.icon}</span>
                <h4 style={{ fontFamily: 'Outfit, sans-serif', color: '#FFE135', margin: 0, fontSize: '1rem' }}>
                  {r.level}
                </h4>
              </div>
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {r.items.map((item) => (
                  <li key={item} style={{ color: '#CCC', fontSize: '0.85rem', marginBottom: 4 }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Tips Latihan Efektif</h2>
        <div className="info-cards">
          {[
            { icon: '📅', title: 'Konsistensi', body: '30 menit setiap hari jauh lebih efektif dari 3 jam seminggu sekali. Otak belajar lewat repetisi konsisten.' },
            { icon: '🎯', title: 'Latihan Terfokus', body: 'Identifikasi masalah spesifik → latih hanya bagian itu → gabungkan kembali. Jangan main dari awal terus.' },
            { icon: '📱', title: 'Rekam Dirimu', body: 'Rekam minimal seminggu sekali. Ini adalah cara paling objektif untuk mendengar perkembanganmu.' },
            { icon: '🎸', title: 'Mainkan Musik', body: 'Jangan hanya latihan exercise — mainkan lagu! Musik nyata adalah motivasi terbaik.' },
            { icon: '👥', title: 'Bermain Bersama', body: 'Jam session dengan orang lain akan mengajarkanmu hal yang tidak bisa dipelajari sendiri.' },
            { icon: '🎧', title: 'Dengarkan Banyak', body: 'Dengarkan musik dengan aktif — analisis bassline, teknik, feel. Telinga adalah instrumen utamamu.' },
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
        <h2 className="section-title">Kesalahan Umum Pemain Bass & Solusinya</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>#</th><th>Kesalahan</th><th>Solusi</th></tr></thead>
            <tbody>
              {mistakes.map((m, i) => (
                <tr key={i}>
                  <td><span className="badge badge-black">{i + 1}</span></td>
                  <td><span style={{ color: '#E74C3C' }}>✗ {m.mistake}</span></td>
                  <td><span style={{ color: '#2ECC71' }}>✓ {m.fix}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Cara Meningkatkan Groove</h2>
        <ol>
          <li style={{ marginBottom: 12 }}>
            <strong>Lock dengan kick drum</strong> — Bayangkan kick drum sebagai "partner" bassmu.
            Setiap not yang kamu mainkan harus berhubungan dengan kick.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Latihan tanpa instrumen</strong> — Ketuk ritme di paha, di meja, sambil
            jalan kaki. Groove adalah di kepala dan tubuh, bukan di jari.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Dengarkan bassist groove terbaik</strong> — James Jamerson, Pino Palladino,
            Donald "Duck" Dunn, Robbie Shakespeare. Internalisasi feel mereka.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Kurangi nada, tambah feel</strong> — Coba mainkan lagu yang sama tapi dengan
            setengah jumlah not. Apakah groovenya meningkat?
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Bermain dengan drummer yang baik</strong> — Tidak ada yang meningkatkan groove
            lebih cepat dari bermain bersama drummer yang solid.
          </li>
        </ol>
      </div>

      <div className="summary-box">
        <p className="summary-title" style={{ fontSize: '1.5rem' }}>Pesan Akhir 💛</p>
        <p style={{ color: '#CCC', lineHeight: 1.9, marginBottom: 16 }}>
          Perjalananmu sebagai bassist baru saja dimulai. Buku ini memberikanmu fondasi — tapi
          rumahnya yang sesungguhnya dibangun dari ribuan jam latihan, ribuan momen bermain bersama
          orang lain, dan ribuan kali kamu memutuskan untuk tidak menyerah.
        </p>
        <p style={{ color: '#CCC', lineHeight: 1.9, marginBottom: 16 }}>
          Bass adalah pilihan yang tepat. Di balik layar setiap lagu yang kamu cintai, ada bassist
          yang bekerja keras — menjaga groove, membangun harmoni, dan merekatkan semua musisi
          menjadi satu kesatuan yang indah.
        </p>
        <p style={{ color: '#FFE135', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>
          Sekarang giliran kamu untuk melakukan hal yang sama. Selamat bermain! 🎸🍊
        </p>
      </div>
    </>
  );
}

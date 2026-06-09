import FretboardDiagram from '@/components/FretboardDiagram';
import ChapterLayout from '@/components/ChapterLayout';

export const metadata = {
  title: 'Lampiran Lengkap — Panduan Bass Guitar',
  description: 'Diagram fretboard lengkap, tangga nada, arpeggio, jadwal 30 hari, kamus istilah bass.',
};

const lampiranChapter = {
  slug: 'lampiran',
  num: null,
  label: 'Lampiran',
  title: 'Lampiran Lengkap',
  icon: '📋',
  time: 'Referensi',
  level: 'Semua level',
  intro: 'Referensi lengkap yang bisa kamu gunakan kapanpun dan dicetak sebagai cheatsheet!',
};

// All notes on 4-string bass fretboard (12 frets)
const fretboardNotes = {
  E: ['E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B', 'C', 'C#/Db', 'D', 'D#/Eb', 'E'],
  A: ['A', 'A#/Bb', 'B', 'C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A'],
  D: ['D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B', 'C', 'C#/Db', 'D'],
  G: ['G', 'G#/Ab', 'A', 'A#/Bb', 'B', 'C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G'],
};

const majorScales = [
  { key: 'C', notes: 'C - D - E - F - G - A - B - C', sharps: 0 },
  { key: 'G', notes: 'G - A - B - C - D - E - F# - G', sharps: 1 },
  { key: 'D', notes: 'D - E - F# - G - A - B - C# - D', sharps: 2 },
  { key: 'A', notes: 'A - B - C# - D - E - F# - G# - A', sharps: 3 },
  { key: 'E', notes: 'E - F# - G# - A - B - C# - D# - E', sharps: 4 },
  { key: 'B', notes: 'B - C# - D# - E - F# - G# - A# - B', sharps: 5 },
  { key: 'F#', notes: 'F# - G# - A# - B - C# - D# - E# - F#', sharps: 6 },
  { key: 'F', notes: 'F - G - A - Bb - C - D - E - F', flats: 1 },
  { key: 'Bb', notes: 'Bb - C - D - Eb - F - G - A - Bb', flats: 2 },
  { key: 'Eb', notes: 'Eb - F - G - Ab - Bb - C - D - Eb', flats: 3 },
  { key: 'Ab', notes: 'Ab - Bb - C - Db - Eb - F - G - Ab', flats: 4 },
  { key: 'Db', notes: 'Db - Eb - F - Gb - Ab - Bb - C - Db', flats: 5 },
];

const minorScales = [
  { key: 'Am', notes: 'A - B - C - D - E - F - G - A' },
  { key: 'Em', notes: 'E - F# - G - A - B - C - D - E' },
  { key: 'Bm', notes: 'B - C# - D - E - F# - G - A - B' },
  { key: 'F#m', notes: 'F# - G# - A - B - C# - D - E - F#' },
  { key: 'C#m', notes: 'C# - D# - E - F# - G# - A - B - C#' },
  { key: 'Dm', notes: 'D - E - F - G - A - Bb - C - D' },
  { key: 'Gm', notes: 'G - A - Bb - C - D - Eb - F - G' },
  { key: 'Cm', notes: 'C - D - Eb - F - G - Ab - Bb - C' },
  { key: 'Fm', notes: 'F - G - Ab - Bb - C - Db - Eb - F' },
  { key: 'Bbm', notes: 'Bb - C - Db - Eb - F - Gb - Ab - Bb' },
];

const schedule30 = [
  { day: 1, topic: 'Tuning & Posisi', rest: false },
  { day: 2, topic: 'Open String', rest: false },
  { day: 3, topic: 'Chromatic Ex.', rest: false },
  { day: 4, topic: 'Quarter Note', rest: false },
  { day: 5, topic: 'Eighth Note', rest: false },
  { day: 6, topic: 'Review Bab 1–2', rest: false },
  { day: 7, topic: 'ISTIRAHAT', rest: true },
  { day: 8, topic: 'C Major Scale', rest: false },
  { day: 9, topic: 'A Minor Scale', rest: false },
  { day: 10, topic: 'G Major Scale', rest: false },
  { day: 11, topic: 'Scale Naik-Turun', rest: false },
  { day: 12, topic: 'Root Note Chord', rest: false },
  { day: 13, topic: 'Progresi I-IV-V', rest: false },
  { day: 14, topic: 'ISTIRAHAT', rest: true },
  { day: 15, topic: 'Pop Groove', rest: false },
  { day: 16, topic: 'Rock Groove', rest: false },
  { day: 17, topic: 'Reggae Groove', rest: false },
  { day: 18, topic: 'Funk Groove', rest: false },
  { day: 19, topic: 'Evaluasi Dasar', rest: false },
  { day: 20, topic: 'Hammer/Pull-off', rest: false },
  { day: 21, topic: 'ISTIRAHAT', rest: true },
  { day: 22, topic: 'Pentatonic Minor', rest: false },
  { day: 23, topic: 'Blues Scale', rest: false },
  { day: 24, topic: 'Arpeggio Dasar', rest: false },
  { day: 25, topic: 'Walking Bass', rest: false },
  { day: 26, topic: 'Slap: Thumb', rest: false },
  { day: 27, topic: 'Slap: Pop', rest: false },
  { day: 28, topic: 'ISTIRAHAT', rest: true },
  { day: 29, topic: 'Ear Training', rest: false },
  { day: 30, topic: 'Jam Bebas! 🎸', rest: false },
];

const glossary = [
  { term: 'Action', def: 'Jarak antara senar dan fretboard. Action rendah = lebih mudah dimainkan tapi mudah buzz.' },
  { term: 'Arpeggio', def: 'Nada-nada chord dimainkan satu per satu secara berurutan.' },
  { term: 'Blue Note', def: 'Nada flatted 5th (♭5) dalam blues scale yang memberikan karakter khas blues.' },
  { term: 'BPM', def: 'Beats Per Minute — satuan kecepatan tempo musik.' },
  { term: 'Bridge', def: '(1) Bagian bass tempat senar bersandar di body. (2) Bagian lagu antara chorus dan verse.' },
  { term: 'Chromatic', def: 'Bergerak semitone demi semitone (1 fret setiap langkah) melalui semua 12 nada.' },
  { term: 'Dead Note', def: 'Not yang dipetik tapi tidak menghasilkan pitch — hanya bunyi perkusif "tuk".' },
  { term: 'Dominant', def: 'Derajat ke-5 dari tangga nada. Chord dominant (V) selalu ingin resolusi ke tonic (I).' },
  { term: 'Dorian', def: 'Mode ke-2 dari tangga nada mayor. Minor scale dengan major 6th — terdengar funky.' },
  { term: 'Dynamics', def: 'Variasi volume dan intensitas dalam bermain musik.' },
  { term: 'Fret', def: 'Strip logam di fretboard yang membagi neck menjadi interval semitone.' },
  { term: 'Fretboard', def: 'Permukaan kayu di atas neck tempat jari kiri menekan senar.' },
  { term: 'Ghost Note', def: 'Sama dengan dead note — bunyi perkusif tanpa pitch yang jelas.' },
  { term: 'Groove', def: 'Feel yang membuat orang ingin bergerak — kombinasi timing, dynamics, dan note choice.' },
  { term: 'Hammer-on', def: 'Teknik menghasilkan not dengan "memukul" fret menggunakan jari kiri tanpa memetik.' },
  { term: 'Interval', def: 'Jarak antara dua nada. Contoh: 1 fret = semitone, 2 fret = tone.' },
  { term: 'Legato', def: 'Bermain dengan transisi nada yang mulus, mengalir. Lawan dari staccato.' },
  { term: 'Mixolydian', def: 'Mode ke-5 dari tangga nada mayor. Mayor scale dengan ♭7 — sangat dipakai di blues.' },
  { term: 'Mode', def: 'Variasi tangga nada yang dimulai dari derajat berbeda dari tangga nada induk.' },
  { term: 'Muting', def: 'Teknik meredam senar agar tidak berbunyi, menggunakan tangan kanan atau kiri.' },
  { term: 'Neck', def: 'Bagian panjang bass tempat fretboard berada. Juga disebut "leher".' },
  { term: 'Octave', def: 'Nada yang sama tapi satu level lebih tinggi atau rendah (12 semitone).' },
  { term: 'Pentatonic', def: 'Tangga nada dengan 5 nada. Sangat populer untuk improvisasi.' },
  { term: 'Pickup', def: 'Komponen elektromagnetik yang mengkonversi getaran senar menjadi sinyal listrik.' },
  { term: 'Pocket', def: 'Kondisi di mana bass dan drum bermain sangat "ngunci" — groove terasa sempurna.' },
  { term: 'Pull-off', def: 'Teknik menghasilkan not dengan menarik jari dari fret tinggi ke rendah.' },
  { term: 'Root Note', def: 'Nada pertama dan fundamental dari sebuah chord — fondasi bassline.' },
  { term: 'Semitone', def: 'Interval terkecil dalam musik Western = 1 fret di bass.' },
  { term: 'Sinkopasi', def: 'Penempatan aksen pada ketukan yang lemah atau off-beat.' },
  { term: 'Slide', def: 'Teknik berpindah nada dengan menggeser jari sepanjang fretboard.' },
  { term: 'Slap Bass', def: 'Teknik bermain menggunakan thumb slap dan pop untuk menghasilkan suara perkusif.' },
  { term: 'Staccato', def: 'Bermain nada yang pendek dan terputus. Lawan dari legato.' },
  { term: 'Tab', def: 'Tablature — sistem notasi yang menunjukkan fret dan senar mana yang dimainkan.' },
  { term: 'Time Signature', def: 'Tanda yang menunjukkan jumlah ketukan per birama (mis. 4/4, 3/4).' },
  { term: 'Tone', def: 'Interval 2 semitone = 2 fret di bass.' },
  { term: 'Tonic', def: 'Derajat ke-1 dari tangga nada — "rumah" dari sebuah kunci musik.' },
  { term: 'Transcribing', def: 'Proses menyalin musik yang didengar ke dalam notasi atau tab.' },
  { term: 'Tuning', def: 'Proses menyesuaikan pitch senar ke nada standar (EADG).' },
  { term: 'Walking Bass', def: 'Teknik jazz di mana setiap ketukan diisi dengan not yang bergerak menghubungkan chord.' },
];

export default function LampiranPage() {
  return (
    <ChapterLayout chapter={lampiranChapter}>
      {/* A. Fretboard Notes Table */}
      <div className="section">
        <h2 className="section-title">A. Tabel Semua Nada pada Fretboard 4-String</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Senar</th>
                {Array.from({ length: 13 }, (_, i) => (
                  <th key={i}>{i === 0 ? 'Open' : `Fret ${i}`}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(fretboardNotes).map(([string, notes]) => (
                <tr key={string}>
                  <td>
                    <strong style={{ color: '#FFE135', fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem' }}>
                      {string}
                    </strong>
                  </td>
                  {notes.map((note, i) => (
                    <td key={i} style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.78rem', textAlign: 'center' }}>
                      {note.includes('#') || note.includes('b') ? (
                        <span style={{ color: '#F39C12' }}>{note}</span>
                      ) : (
                        <strong style={{ color: '#2ECC71' }}>{note}</strong>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 8, color: '#888', fontSize: '0.85rem' }}>
          Hijau = nada natural (natural notes) · Orange = nada alterasi (sharps/flats) · Fret 12 = oktaf dari open string
        </p>
      </div>

      {/* B. Major Scales */}
      <div className="section">
        <h2 className="section-title">B. Tangga Nada Mayor Lengkap</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Kunci</th><th>Nada-nada</th><th>#/b</th></tr>
            </thead>
            <tbody>
              {majorScales.map((s) => (
                <tr key={s.key}>
                  <td><strong style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', color: '#FFE135' }}>{s.key}</strong></td>
                  <td><span className="font-mono" style={{ fontSize: '0.85rem' }}>{s.notes}</span></td>
                  <td>
                    {s.sharps ? <span style={{ color: '#F39C12' }}>{s.sharps}#</span> :
                     s.flats ? <span style={{ color: '#3498DB' }}>{s.flats}b</span> :
                     <span style={{ color: '#2ECC71' }}>No ♯/♭</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* C. Minor Scales */}
      <div className="section">
        <h2 className="section-title">C. Tangga Nada Minor Natural Lengkap</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Kunci</th><th>Nada-nada</th></tr>
            </thead>
            <tbody>
              {minorScales.map((s) => (
                <tr key={s.key}>
                  <td><strong style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', color: '#3498DB' }}>{s.key}</strong></td>
                  <td><span className="font-mono" style={{ fontSize: '0.85rem' }}>{s.notes}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* D. Arpeggio */}
      <div className="section">
        <h2 className="section-title">D. Referensi Arpeggio</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Tipe</th><th>Formula</th><th>Contoh (kunci C)</th><th>Contoh (kunci A)</th></tr>
            </thead>
            <tbody>
              {[
                ['Major', '1 - 3 - 5', 'C - E - G', 'A - C# - E'],
                ['Minor', '1 - ♭3 - 5', 'C - Eb - G', 'A - C - E'],
                ['Dominant 7', '1 - 3 - 5 - ♭7', 'C - E - G - Bb', 'A - C# - E - G'],
                ['Major 7', '1 - 3 - 5 - 7', 'C - E - G - B', 'A - C# - E - G#'],
                ['Minor 7', '1 - ♭3 - 5 - ♭7', 'C - Eb - G - Bb', 'A - C - E - G'],
                ['Diminished', '1 - ♭3 - ♭5', 'C - Eb - Gb', 'A - C - Eb'],
                ['Augmented', '1 - 3 - #5', 'C - E - G#', 'A - C# - E#'],
                ['Sus2', '1 - 2 - 5', 'C - D - G', 'A - B - E'],
                ['Sus4', '1 - 4 - 5', 'C - F - G', 'A - D - E'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><span className="font-mono" style={{ color: '#FFE135', fontSize: '0.85rem' }}>{row[1]}</span></td>
                  <td><span className="font-mono" style={{ fontSize: '0.85rem' }}>{row[2]}</span></td>
                  <td><span className="font-mono" style={{ fontSize: '0.85rem' }}>{row[3]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* E. 30-Day Schedule */}
      <div className="section">
        <h2 className="section-title">E. Jadwal Latihan 30 Hari</h2>
        <p style={{ color: '#666', marginBottom: 16 }}>
          Durasi harian: <strong>30–45 menit</strong>. Istirahat di hari 7, 14, 21, 28 untuk pemulihan.
          Selalu mulai dengan <strong>tuning</strong> dan akhiri dengan <strong>latihan groove</strong>.
        </p>
        <div className="schedule-grid">
          {schedule30.map((d) => (
            <div key={d.day} className={`schedule-day ${d.rest ? 'rest' : ''}`}>
              <div className="schedule-day-num">{d.day}</div>
              <div className="schedule-day-topic" style={{ fontSize: d.rest ? '0.7rem' : '0.65rem', fontWeight: d.rest ? 700 : 400 }}>
                {d.topic}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* F. Glossary */}
      <div className="section">
        <h2 className="section-title">F. Kamus Istilah Bass</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Istilah</th><th>Definisi</th></tr>
            </thead>
            <tbody>
              {glossary.map((g) => (
                <tr key={g.term}>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <strong style={{ fontFamily: 'Space Mono, monospace', color: '#FFE135' }}>{g.term}</strong>
                  </td>
                  <td style={{ fontSize: '0.88rem' }}>{g.def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="callout banana">
        <span className="callout-icon">🍊</span>
        <div>
          <p className="callout-title">Cetak Lampiran Ini!</p>
          <p className="callout-body">
            Halaman ini dirancang untuk bisa dicetak sebagai <strong>cheatsheet</strong> referensi
            cepat. Klik tombol "🖨️ Cetak" di navigasi atas untuk mencetak halaman ini. Tempelkan
            di tempat latihanmu!
          </p>
        </div>
      </div>
    </ChapterLayout>
  );
}

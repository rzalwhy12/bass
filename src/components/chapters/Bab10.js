export default function Bab10() {
  const genres = [
    {
      name: 'Pop',
      emoji: '🎤',
      color: '#FFE135',
      bpm: '90–120 BPM',
      characteristics: [
        'Bassline sederhana, repetitif, dan mudah diingat',
        'Mengikuti chord secara ketat — root note sebagai fondasi',
        'Kurang lebih mengikuti kick drum',
        'Tidak banyak improvisasi — melayani lagu',
        'Eighth note atau quarter note groove',
      ],
      bassists: 'Paul McCartney, Nathan East, Pino Palladino',
      groove: `Pop Rock Groove (Key: C | 4/4 | 100 BPM):
A |--3--3--3-5--3--3--3-5--|
    C  C  C  D  C  C  C  D
    1  +  2  +  3  +  4  +`,
    },
    {
      name: 'Rock',
      emoji: '🎸',
      color: '#E74C3C',
      bpm: '100–160 BPM',
      characteristics: [
        'Lebih agresif dan bertenaga dibanding pop',
        'Driving eighth note sangat umum',
        'Bass sering mengikuti gitar rhythm atau riff',
        'Power chord root notes — E, A, D, G pentatonic',
        'Kadang menggunakan distorsi atau overdrive',
      ],
      bassists: 'John Entwistle (The Who), Cliff Burton (Metallica), Geddy Lee (Rush)',
      groove: `Classic Rock Groove (Key: E | 4/4 | 120 BPM):
E |--0--0--0--0--0--0--0--0--|  (driving 8th on E)
   1  +  2  +  3  +  4  +
Variasi:
E |--0--0--3--0--0--3--0--0--|  (tambah passing note G)`,
    },
    {
      name: 'Funk',
      emoji: '🕺',
      color: '#F39C12',
      bpm: '90–115 BPM',
      characteristics: [
        'Sixteenth note groove dengan ghost note',
        'Sinkopasi yang kuat — aksen di off-beat',
        'Pocket sangat ketat dengan kick drum',
        'Ghost note (dead note) memberikan tekstur ritmis',
        'Slap & pop sangat umum',
      ],
      bassists: 'Larry Graham, Bootsy Collins, Marcus Miller, Flea (RHCP)',
      groove: `Funk Groove (Key: E | 4/4 | 95 BPM):
E |--0--x-0-x-0--x-0-x-0--|
    1  e + a 2  e + a 3  
(x = ghost note — petik ringan tanpa pitch)`,
    },
    {
      name: 'Jazz',
      emoji: '🎷',
      color: '#9B59B6',
      bpm: '80–220 BPM',
      characteristics: [
        'Walking bass — setiap ketukan diisi (quarter note)',
        'Menggunakan arpeggio dan approach note',
        'Chord yang lebih kompleks: maj7, m7, dom7, dim',
        'Swing feel — eighth note tidak straight',
        'Improvisasi dan interaksi dengan pemain lain',
      ],
      bassists: 'Ron Carter, Paul Chambers, Charles Mingus, Jaco Pastorius',
      groove: `Jazz Walking Bass (Key: C | 4/4 | Swing 100 BPM):
A |--3--2--0-----|
E |-------3--2---|
   C   E  G  B    (Cmaj7 arpeggio + approach)
Setiap bar diisi 4 quarter note`,
    },
    {
      name: 'R&B / Soul',
      emoji: '❤️',
      color: '#E74C3C',
      bpm: '65–100 BPM',
      characteristics: [
        'Groove yang smooth dan soulful',
        'Gabungan elemen funk dan jazz',
        'Sixteenth note groove tapi lebih laid-back',
        'Call and response dengan melodi vokal',
        'Sering menggunakan chord extensions (7th, 9th)',
      ],
      bassists: 'James Jamerson (Motown), Bootsy Collins, Pino Palladino',
      groove: `R&B Groove (Key: F | 4/4 | 88 BPM):
A |--8--x--8--x--7--x--8--x--|
    F  gh F  gh  E  gh F  gh
(Laid-back feel, ghost note banyak)`,
    },
    {
      name: 'Reggae',
      emoji: '🌴',
      color: '#2ECC71',
      bpm: '65–85 BPM',
      characteristics: [
        'Off-beat emphasis — bass tidak selalu di ketukan 1',
        'Palm mute untuk karakter suara "berdengung"',
        'Sering drop D atau detuning',
        'Ruang (rest) sangat penting — biarkan musik bernapas',
        '"Rockers" style: bass lebih busy, atau "one drop": minimal',
      ],
      bassists: 'Robbie Shakespeare, Family Man Barrett, Aston Barrett',
      groove: `Reggae One Drop (Key: C | 4/4 | 75 BPM):
A |------0---------0--0-----|
    .  .  A  .  .  A  A  .
    1  e  +  a  2  e  +  a
(Bass tidak di ketukan 1! Emphasis di off-beat = karakter reggae)`,
    },
  ];

  return (
    <>
      <div className="section">
        <h2 className="section-title">Kenali Karakteristik Bass Setiap Genre</h2>
        <p>
          Setiap genre musik memiliki "bahasa" bassline yang unik. Seorang bassist yang serba bisa
          (versatile) adalah aset berharga bagi band manapun. Mari pelajari karakteristik dan
          contoh groove dari 6 genre utama!
        </p>
      </div>

      {genres.map((genre) => (
        <div key={genre.name} className="section">
          <div style={{
            background: 'linear-gradient(135deg, #0D0D0D, #1A1A1A)',
            borderRadius: 20,
            padding: 28,
            border: `2px solid ${genre.color}22`,
            borderLeft: `5px solid ${genre.color}`,
            marginBottom: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: '2.5rem' }}>{genre.emoji}</span>
              <div>
                <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: genre.color, fontSize: '1.8rem', margin: 0 }}>
                  {genre.name}
                </h2>
                <span style={{ fontFamily: 'Space Mono, monospace', color: '#666', fontSize: '0.8rem' }}>♩ {genre.bpm}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 16 }}>
              <div>
                <p style={{ color: genre.color, fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  Karakteristik
                </p>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {genre.characteristics.map((c) => (
                    <li key={c} style={{ color: '#CCC', fontSize: '0.88rem', marginBottom: 4 }}>{c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p style={{ color: genre.color, fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  Bassist Legendaris
                </p>
                <p style={{ color: '#AAA', fontSize: '0.88rem', lineHeight: 1.6 }}>{genre.bassists}</p>
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 10, padding: 16, borderLeft: `3px solid ${genre.color}` }}>
              <p style={{ color: genre.color, fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.75rem', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                Contoh Groove
              </p>
              <pre style={{ fontFamily: 'Space Mono, monospace', color: '#7EC8A4', fontSize: '0.78rem', whiteSpace: 'pre', overflowX: 'auto', margin: 0, lineHeight: 1.7 }}>
                {genre.groove}
              </pre>
            </div>
          </div>
        </div>
      ))}

      <div className="section">
        <h2 className="section-title">Latihan Genre Switching</h2>
        <div className="exercise-box">
          <p className="exercise-title">Genre Hopping Exercise <span className="bpm-target">85 BPM</span></p>
          <div className="exercise-content">
            <p style={{ color: '#CCC', marginBottom: 12 }}>
              Mainkan 4 bar dalam setiap genre, lalu pindah ke genre berikutnya — key tetap C!
            </p>
            <div className="exercise-notation">
{`4 bar Pop C → 4 bar Rock C → 4 bar Funk C → 4 bar Reggae C

Tips: perhatikan bagaimana feel-nya berubah walau key sama.
Inilah yang disebut "genre awareness" — kunci bassist yang versatile!`}
            </div>
          </div>
        </div>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — Dengarkan Sebelum Mainkan</p>
            <p className="callout-body">
              Sebelum mencoba groove suatu genre baru, <strong>dengarkan sebanyak mungkin lagu
              dari genre tersebut</strong>. Fokuskan perhatian pada bassline. Setelah kamu
              "mendengar" genre itu di kepalamu, jauh lebih mudah untuk mereproduksinya di bass.
              Dengarkan: 1 jam, mainkan: 30 menit.
            </p>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 10</p>
        <ul className="summary-list">
          <li>Pop: sederhana, root-based, mengikuti kick drum, melayani lagu</li>
          <li>Rock: bertenaga, driving eighth note, mengikuti gitar atau power chord riff</li>
          <li>Funk: sixteenth note, sinkopasi, ghost note, pocket ketat dengan kick</li>
          <li>Jazz: walking bass, arpeggio, approach note, swing feel</li>
          <li>R&B: smooth, laid-back sixteenth, call & response dengan vokal</li>
          <li>Reggae: off-beat emphasis, palm mute, biarkan ruang bernapas</li>
          <li>Dengarkan banyak lagu dari setiap genre sebelum mencoba memainkannya</li>
        </ul>
      </div>
    </>
  );
}

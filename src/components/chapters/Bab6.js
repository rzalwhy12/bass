export default function Bab6() {
  return (
    <>
      <div className="section">
        <h2 className="section-title">6.1 Anatomi Groove</h2>
        <p>
          Sebuah groove yang baik memiliki tiga komponen utama yang harus berjalan bersama:
        </p>
        <div className="info-cards">
          {[
            { icon: '⏱️', title: 'Timing', body: 'Not dimainkan tepat pada tempatnya — tidak terlalu cepat (rushing) atau lambat (dragging).' },
            { icon: '🔊', title: 'Dynamics', body: 'Variasi volume dan intensitas membuat groove terasa hidup. Not yang "aksen" dimainkan lebih kuat.' },
            { icon: '🎵', title: 'Note Choice', body: 'Pilihan nada yang tepat sesuai chord dan feel musik. Root note selalu aman, 5th menambah warna.' },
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
        <h2 className="section-title">6.2 Groove Pop</h2>
        <p>
          Pop groove biasanya simpel, repetitif, dan mengikuti kick drum. Ketukan 1 dan 3 adalah
          "down beat", ketukan 2 dan 4 adalah "up beat" (snare). Bass sering bermain bersama kick.
        </p>
        <div className="exercise-box">
          <p className="exercise-title">Pop Groove Dasar — C Major <span className="bpm-target">80 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Rhythm notation: K=Kick, S=Snare, B=Bass

Drum:  | K . . . S . . . K . . . S . . . |
Bass:  | C . . . . . . A . C . . . . . . |
         1   +   2   +   3   +   4   +

Tab Bass (Senar A/E/D/G):
A |--3-----------5-----3-----------| 
    C             A     C
(Titik = not tidak dimainkan, istirahat)`}
            </div>
            <p style={{ marginTop: 12, color: '#AAA', fontSize: '0.88rem' }}>
              💡 Not C dimainkan bersama kick drum ketukan 1, lalu A di ketukan 3+.
              Ini menciptakan "pocket" yang rapat dengan drum.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">6.3 Groove Rock</h2>
        <p>
          Rock groove biasanya lebih berat dan bertenaga. Bass sering bermain lebih banyak not dan
          kadang mengisi ruang antara kick drum. Eighth note driving groove sangat umum di rock.
        </p>
        <div className="exercise-box">
          <p className="exercise-title">Rock Groove — E Power Chord <span className="bpm-target">90 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Rock "driving eighth" groove:

Tab:
E |--0--0--0--0--0--0--0--0--|
    1  +  2  +  3  +  4  +
   (Semua eighth note, open E senar)

Variasi (dengan 5th):
E |--0--0--0--0--0--0--0--0--|
A |------------------7--------|
   (Add G — 5th dari C — di ketukan 4+)`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">6.4 Groove Reggae</h2>
        <p>
          Reggae memiliki karakter bass yang sangat unik: <strong>skank</strong> pada ketukan
          off-beat dan bass yang "berjalan" santai. Ciri khasnya adalah bunyi yang "berat" dan
          "melompat" (bouncy feel).
        </p>
        <div className="callout banana">
          <span className="callout-icon">🍊</span>
          <div>
            <p className="callout-title">Rahasia Reggae Bass</p>
            <p className="callout-body">
              Di reggae, bass sering dimainkan dengan <strong>palm mute ringan</strong> sehingga
              terdengar lebih "muffled" (teredam) dan "berdengung". Ini memberikan karakter khas
              yang membedakannya dari genre lain.
            </p>
          </div>
        </div>
        <div className="exercise-box">
          <p className="exercise-title">Reggae One Drop Groove <span className="bpm-target">75 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Reggae "One Drop":
Drum:  | . . . . K+S . . . . . . K+S . . |
Bass:  | . A . . . A A . . A . . . A A . |
         1   +   2   +   3   +   4   +

Tab (A = open senar A):
A |----0-----------0--0---------0--0--|
    .   1+  .   .   3  3+  .   .  4+ 
(Titik = diam, bass bermain off-beat!)`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">6.5 Groove Funk Dasar</h2>
        <p>
          Funk adalah genre di mana bass paling menonjol! Karakteristiknya adalah sixteenth note
          groove yang sinkopasi, ghost note, dan pocket yang sangat rapat dengan kick drum.
        </p>
        <div className="exercise-box">
          <p className="exercise-title">Basic Funk Groove — E <span className="bpm-target">80 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Funk sixteenth groove (E=main note, x=ghost note):
| 1  e  +  a  2  e  +  a  3  e  +  a  4  e  +  a |
| E  x  .  E  .  x  E  .  E  x  .  E  .  x  E  . |
  ↑        ↑        ↑        ↑

Tab:
E |--0--x-----0-----x--0-----x--0-----x--0--|
   (x = ghost note — petik ringan, hampir tidak berbunyi)
   
Tips: aksenkan ketukan 1, e+a yang ada not E. Ghost note lebih ringan.`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">6.6 Sinkopasi Sederhana</h2>
        <p>
          <strong>Sinkopasi</strong> adalah penempatan aksen pada ketukan yang "lemah" atau
          off-beat. Ini adalah elemen yang membuat groove terasa "bouncy" dan tidak membosankan.
        </p>
        <div className="exercise-box">
          <p className="exercise-title">Sinkopasi Dasar <span className="bpm-target">75 BPM</span></p>
          <div className="exercise-content">
            <div className="exercise-notation">
{`Non-syncopated (membosankan):
| C . C . C . C . |
  1   2   3   4

Syncopated (groove!):
| C . . C . C . . |
  1       2+  3
  
Atau:
| . C . . C . C . |
    1+      3   4
(Not dimainkan SEBELUM ketukan yang terasa — ini sinkopasi!)`}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Latihan Membuat Groove Sendiri</h2>
        <div className="exercise-box">
          <p className="exercise-title">Creative Exercise — Buat Groove-mu Sendiri</p>
          <div className="exercise-content">
            <p style={{ color: '#CCC', marginBottom: 12 }}>Gunakan template ini untuk membuat groove sendiri:</p>
            <div className="exercise-notation">
{`Template 4/4 (isi dengan nada atau tanda diam):
| _  _  _  _  |  _  _  _  _  |
  1  +  2  +     3  +  4  +

Langkah:
1. Pilih chord/key (misal: C major)
2. Tentukan genre feel-nya (pop? rock? funk?)
3. Tempatkan root note (C) minimal di ketukan 1
4. Tambahkan not lain: 5th (G), 3rd (E), atau approaching note
5. Mainkan dengan metronome 70 BPM
6. Rekam dan evaluasi!`}
            </div>
          </div>
        </div>

        <div className="callout instructor">
          <span className="callout-icon">👨‍🏫</span>
          <div>
            <p className="callout-title">Tips Instruktur — Less Is More</p>
            <p className="callout-body">
              Salah satu pelajaran terpenting dalam bass: <strong>lebih sedikit seringkali
              lebih baik</strong>. Groove yang sederhana namun dimainkan dengan timing sempurna
              jauh lebih powerful dari bassline yang rumit tapi tidak on-groove. Dengarkan James
              Jamerson, Paul McCartney, atau Robbie Shakespeare untuk inspirasi.
            </p>
          </div>
        </div>
      </div>

      <div className="summary-box">
        <p className="summary-title">📝 Rangkuman Bab 6</p>
        <ul className="summary-list">
          <li>Groove = timing + dynamics + note choice yang tepat</li>
          <li>Pop groove: sederhana, ikuti kick drum, repetitif dan catchy</li>
          <li>Rock groove: bertenaga, eighth note driving, mengisi celah antar kick</li>
          <li>Reggae groove: off-beat, palm mute, bouncy feel dengan karakter berdengung</li>
          <li>Funk groove: sixteenth note, sinkopasi, ghost note, sangat rapat dengan kick</li>
          <li>Sinkopasi = aksen di off-beat, membuat groove terasa hidup dan tidak membosankan</li>
          <li>"Less is more" — groove sederhana yang tepat lebih powerful dari bassline rumit</li>
        </ul>
      </div>
    </>
  );
}
